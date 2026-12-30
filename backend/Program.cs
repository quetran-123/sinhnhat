using System.Collections.Concurrent;
using System.Text.Json;
using System.Threading.Channels;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();
app.UseCors();

var dataDir = Path.Combine(app.Environment.ContentRootPath, "data");
Directory.CreateDirectory(dataDir);
var wishesFilePath = Path.Combine(dataDir, "wishes.json");
var messiWishesFilePath = Path.Combine(dataDir, "messi-wishes.json");
var bicWishesFilePath = Path.Combine(dataDir, "bic-wishes.json");
var fileLock = new SemaphoreSlim(1, 1);

var jsonOptions = new JsonSerializerOptions
{
    PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
    WriteIndented = true
};

async Task<List<WishItem>> ReadWishesFromAsync(string path)
{
    if (!File.Exists(path))
    {
        return new List<WishItem>();
    }

    var json = await File.ReadAllTextAsync(path);
    if (string.IsNullOrWhiteSpace(json))
    {
        return new List<WishItem>();
    }

    return JsonSerializer.Deserialize<List<WishItem>>(json, jsonOptions) ?? new List<WishItem>();
}

async Task SaveWishesToAsync(string path, List<WishItem> wishes)
{
    var json = JsonSerializer.Serialize(wishes, jsonOptions);
    await File.WriteAllTextAsync(path, json);
}

Task<List<WishItem>> ReadWishesAsync() => ReadWishesFromAsync(wishesFilePath);
Task SaveWishesAsync(List<WishItem> wishes) => SaveWishesToAsync(wishesFilePath, wishes);

app.MapGet("/api/health", () => Results.Ok(new
{
    status = "healthy",
    service = "BirthdayApi",
    timestamp = DateTimeOffset.UtcNow
}));

app.MapGet("/api/birthday-config", () => Results.Ok(new
{
    recipientName = "Trần Ngọc Diệp",
    shortName = "Anh Diệp",
    age = 25,
    version = "v25.0.0",
    senderName = "Gỏi",
    greetingTitle = "Chúc Mừng Sinh Nhật Anh Diệp!",
    patchNotes = new[]
    {
        new { tag = "FIXED", text = "Xóa sạch mọi bug khó chịu, deadline dí và những ngày mệt mỏi của phiên bản v24." },
        new { tag = "ADDED", text = "Nạp đầy năng lượng tích cực, sức khỏe dồi dào, ngủ ngon giấc và nhiều niềm vui bất ngờ." },
        new { tag = "UPGRADED", text = "Nâng cấp sự nghiệp thăng hoa, code luôn chạy mượt 0 Errors - 0 Warnings, lương thưởng tăng đều." },
        new { tag = "OPTIMIZED", text = "Tối ưu độ đẹp trai, phong độ và hạnh phúc trọn vẹn ở cột mốc tuổi 25 rực rỡ!" }
    }
}));

app.MapGet("/api/wishes", async () =>
{
    await fileLock.WaitAsync();
    try
    {
        var wishes = await ReadWishesAsync();
        return Results.Ok(wishes.OrderByDescending(w => w.CreatedAt));
    }
    finally
    {
        fileLock.Release();
    }
});

app.MapPost("/api/wishes", async (CreateWishRequest request) =>
{
    var trimmed = request.Text?.Trim();
    if (string.IsNullOrWhiteSpace(trimmed))
    {
        return Results.BadRequest(new { error = "Điều ước không được để trống nha anh!" });
    }

    if (trimmed.Length > 500)
    {
        return Results.BadRequest(new { error = "Điều ước hơi dài quá 500 ký tự rồi, rút gọn xíu nha anh!" });
    }

    var newWish = new WishItem(
        Id: Guid.NewGuid().ToString("N")[..8],
        Text: trimmed,
        Author: string.IsNullOrWhiteSpace(request.Author) ? "Trần Ngọc Diệp" : request.Author.Trim(),
        CreatedAt: DateTimeOffset.UtcNow
    );

    await fileLock.WaitAsync();
    try
    {
        var wishes = await ReadWishesAsync();
        wishes.Insert(0, newWish);
        await SaveWishesAsync(wishes);
    }
    finally
    {
        fileLock.Release();
    }

    return Results.Created($"/api/wishes/{newWish.Id}", newWish);
});

app.MapGet("/api/messi/wishes", async () =>
{
    await fileLock.WaitAsync();
    try
    {
        var wishes = await ReadWishesFromAsync(messiWishesFilePath);
        return Results.Ok(wishes.OrderByDescending(w => w.CreatedAt));
    }
    finally
    {
        fileLock.Release();
    }
});

app.MapPost("/api/messi/wishes", async (CreateWishRequest request) =>
{
    var trimmed = request.Text?.Trim();
    if (string.IsNullOrWhiteSpace(trimmed))
    {
        return Results.BadRequest(new { error = "Messi hãy viết một điều ước trước khi gửi nha!" });
    }

    if (trimmed.Length > 500)
    {
        return Results.BadRequest(new { error = "Điều ước hơi dài quá 500 ký tự rồi!" });
    }

    var newWish = new WishItem(
        Id: Guid.NewGuid().ToString("N")[..8],
        Text: trimmed,
        Author: string.IsNullOrWhiteSpace(request.Author) ? "Bé Messi" : request.Author.Trim(),
        CreatedAt: DateTimeOffset.UtcNow
    );

    await fileLock.WaitAsync();
    try
    {
        var wishes = await ReadWishesFromAsync(messiWishesFilePath);
        wishes.Insert(0, newWish);
        await SaveWishesToAsync(messiWishesFilePath, wishes);
    }
    finally
    {
        fileLock.Release();
    }

    return Results.Created($"/api/messi/wishes/{newWish.Id}", newWish);
});

var bicSubscribers = new ConcurrentDictionary<Guid, Channel<BicWishEvent>>();

async Task<List<BicWishItem>> ReadBicWishesAsync()
{
    if (!File.Exists(bicWishesFilePath))
    {
        return new List<BicWishItem>();
    }

    var json = await File.ReadAllTextAsync(bicWishesFilePath);
    if (string.IsNullOrWhiteSpace(json))
    {
        return new List<BicWishItem>();
    }

    return JsonSerializer.Deserialize<List<BicWishItem>>(json, jsonOptions) ?? new List<BicWishItem>();
}

async Task SaveBicWishesAsync(List<BicWishItem> wishes)
{
    var json = JsonSerializer.Serialize(wishes, jsonOptions);
    await File.WriteAllTextAsync(bicWishesFilePath, json);
}

void BroadcastBicEvent(BicWishEvent evt)
{
    foreach (var sub in bicSubscribers.Values)
    {
        sub.Writer.TryWrite(evt);
    }
}

app.MapGet("/api/bic/wishes", async () =>
{
    await fileLock.WaitAsync();
    try
    {
        var wishes = await ReadBicWishesAsync();
        return Results.Ok(wishes.OrderByDescending(w => w.CreatedAt));
    }
    finally
    {
        fileLock.Release();
    }
});

app.MapGet("/api/bic/wishes/stream", async (HttpContext ctx, CancellationToken ct) =>
{
    ctx.Response.Headers.ContentType = "text/event-stream";
    ctx.Response.Headers.CacheControl = "no-cache";
    ctx.Response.Headers.Connection = "keep-alive";

    var subId = Guid.NewGuid();
    var channel = Channel.CreateUnbounded<BicWishEvent>();
    bicSubscribers[subId] = channel;

    try
    {
        await ctx.Response.WriteAsync(": connected\n\n", ct);
        await ctx.Response.Body.FlushAsync(ct);

        await foreach (var evt in channel.Reader.ReadAllAsync(ct))
        {
            var payload = JsonSerializer.Serialize(evt, jsonOptions);
            await ctx.Response.WriteAsync($"data: {payload}\n\n", ct);
            await ctx.Response.Body.FlushAsync(ct);
        }
    }
    catch (OperationCanceledException)
    {
        // Client disconnected cleanly
    }
    finally
    {
        bicSubscribers.TryRemove(subId, out _);
        channel.Writer.TryComplete();
    }
});

app.MapPost("/api/bic/wishes", async (CreateBicWishRequest request) =>
{
    var trimmed = request.Text?.Trim();
    if (string.IsNullOrWhiteSpace(trimmed))
    {
        return Results.BadRequest(new { error = "Nội dung lời chúc / điều ước không được để trống!" });
    }

    if (trimmed.Length > 500)
    {
        return Results.BadRequest(new { error = "Nội dung hơi dài quá 500 ký tự!" });
    }

    BicWishItem? newWish = null;

    await fileLock.WaitAsync();
    try
    {
        var wishes = await ReadBicWishesAsync();
        var usedPieces = wishes
            .Where(w => w.PieceIndex.HasValue)
            .Select(w => w.PieceIndex!.Value)
            .ToHashSet();

        int? chosenPiece = request.PieceIndex;
        if (chosenPiece.HasValue)
        {
            if (chosenPiece.Value < 1 || chosenPiece.Value > 41)
            {
                return Results.BadRequest(new { error = "Mảnh ghép không hợp lệ (chỉ từ #1 đến #41)!" });
            }

            if (usedPieces.Contains(chosenPiece.Value))
            {
                return Results.Conflict(new
                {
                    code = "PIECE_TAKEN",
                    error = $"Mảnh ghép #{chosenPiece.Value} vừa có đồng đội khác chọn trước rồi! Bạn hãy chọn mảnh ghép khác chưa sáng nha!"
                });
            }
        }
        else
        {
            chosenPiece = Enumerable.Range(1, 41).FirstOrDefault(i => !usedPieces.Contains(i));
            if (chosenPiece == 0)
            {
                return Results.Conflict(new
                {
                    code = "ALL_TAKEN",
                    error = "Cả 41 mảnh ghép của số 12 đã được thắp sáng trọn vẹn rồi!"
                });
            }
        }

        var trimmedFuture = string.IsNullOrWhiteSpace(request.FutureNote) ? null : request.FutureNote.Trim();
        if (trimmedFuture is { Length: > 350 })
        {
            return Results.BadRequest(new { error = "Cam kết / lời nhắn năm 2027 hơi dài quá 350 ký tự!" });
        }

        var trimmedHope = string.IsNullOrWhiteSpace(request.Hope2027) ? null : request.Hope2027.Trim();
        if (trimmedHope is { Length: > 220 })
        {
            trimmedHope = trimmedHope[..220];
        }

        int? validJoinYear = request.JoinYear is >= 2015 and <= 2027 ? request.JoinYear : null;
        string? validAvatar = null;
        if (!string.IsNullOrWhiteSpace(request.AvatarUrl))
        {
            var av = request.AvatarUrl.Trim();
            if (av.Length <= 80000 && (av.StartsWith("data:image/") || av.StartsWith("https://") || av.StartsWith("/")))
            {
                validAvatar = av;
            }
        }

        newWish = new BicWishItem(
            Id: Guid.NewGuid().ToString("N")[..8],
            Author: string.IsNullOrWhiteSpace(request.Author) ? "Thành viên BIC Cửu Long" : request.Author.Trim(),
            Role: string.IsNullOrWhiteSpace(request.Role) ? "BIC Cửu Long" : request.Role.Trim(),
            Keyword: string.IsNullOrWhiteSpace(request.Keyword) ? "Gắn kết" : request.Keyword.Trim(),
            Text: trimmed,
            PieceIndex: chosenPiece,
            OwnerId: string.IsNullOrWhiteSpace(request.OwnerId) ? null : request.OwnerId.Trim(),
            CreatedAt: DateTimeOffset.UtcNow,
            FutureNote: trimmedFuture,
            JoinYear: validJoinYear,
            AvatarUrl: validAvatar,
            Hope2027: trimmedHope
        );

        wishes.Insert(0, newWish);
        await SaveBicWishesAsync(wishes);
    }
    finally
    {
        fileLock.Release();
    }

    BroadcastBicEvent(new BicWishEvent("create", newWish, newWish.Id));
    return Results.Created($"/api/bic/wishes/{newWish.Id}", newWish);
});

app.MapPut("/api/bic/wishes/{id}", async (string id, UpdateBicWishRequest request) =>
{
    var trimmed = request.Text?.Trim();
    if (string.IsNullOrWhiteSpace(trimmed))
    {
        return Results.BadRequest(new { error = "Nội dung lời chúc / điều ước không được để trống!" });
    }

    if (trimmed.Length > 500)
    {
        return Results.BadRequest(new { error = "Nội dung hơi dài quá 500 ký tự!" });
    }

    BicWishItem? updatedWish = null;

    await fileLock.WaitAsync();
    try
    {
        var wishes = await ReadBicWishesAsync();
        var idx = wishes.FindIndex(w => w.Id == id);
        if (idx < 0)
        {
            return Results.NotFound(new { error = "Không tìm thấy lời chúc!" });
        }

        var existing = wishes[idx];
        if (string.IsNullOrWhiteSpace(request.OwnerId) || existing.OwnerId != request.OwnerId)
        {
            return Results.Json(new { error = "Bạn chỉ có thể sửa lời chúc do chính mình gửi!" }, statusCode: 403);
        }

        int? nextJoinYear = request.JoinYear.HasValue
            ? (request.JoinYear is >= 2015 and <= 2027 ? request.JoinYear : null)
            : existing.JoinYear;

        string? nextAvatar = existing.AvatarUrl;
        if (request.AvatarUrl is not null)
        {
            var av = request.AvatarUrl.Trim();
            if (string.IsNullOrEmpty(av))
            {
                nextAvatar = null;
            }
            else if (av.Length <= 80000 && (av.StartsWith("data:image/") || av.StartsWith("https://") || av.StartsWith("/")))
            {
                nextAvatar = av;
            }
        }

        updatedWish = existing with
        {
            Author = string.IsNullOrWhiteSpace(request.Author) ? existing.Author : request.Author.Trim(),
            Role = string.IsNullOrWhiteSpace(request.Role) ? "BIC Cửu Long" : request.Role.Trim(),
            Keyword = string.IsNullOrWhiteSpace(request.Keyword) ? existing.Keyword : request.Keyword.Trim(),
            Text = trimmed,
            FutureNote = request.FutureNote is null ? existing.FutureNote : (string.IsNullOrWhiteSpace(request.FutureNote) ? null : request.FutureNote.Trim()),
            JoinYear = nextJoinYear,
            AvatarUrl = nextAvatar,
            Hope2027 = request.Hope2027 is null ? existing.Hope2027 : (string.IsNullOrWhiteSpace(request.Hope2027) ? null : request.Hope2027.Trim())
        };

        wishes[idx] = updatedWish;
        await SaveBicWishesAsync(wishes);
    }
    finally
    {
        fileLock.Release();
    }

    BroadcastBicEvent(new BicWishEvent("update", updatedWish, updatedWish.Id));
    return Results.Ok(updatedWish);
});

app.MapDelete("/api/bic/wishes/{id}", async (string id, string? ownerId) =>
{
    await fileLock.WaitAsync();
    try
    {
        var wishes = await ReadBicWishesAsync();
        var idx = wishes.FindIndex(w => w.Id == id);
        if (idx < 0)
        {
            return Results.NotFound(new { error = "Không tìm thấy lời chúc!" });
        }

        var existing = wishes[idx];
        if (string.IsNullOrWhiteSpace(ownerId) || existing.OwnerId != ownerId)
        {
            return Results.Json(new { error = "Bạn chỉ có thể xóa lời chúc do chính mình gửi!" }, statusCode: 403);
        }

        wishes.RemoveAt(idx);
        await SaveBicWishesAsync(wishes);
    }
    finally
    {
        fileLock.Release();
    }

    BroadcastBicEvent(new BicWishEvent("delete", null, id));
    return Results.Ok(new { deleted = true, id });
});

var port = Environment.GetEnvironmentVariable("PORT") ?? "5000";
app.Run($"http://0.0.0.0:{port}");

record WishItem(string Id, string Text, string Author, DateTimeOffset CreatedAt);
record CreateWishRequest(string? Text, string? Author);
record BicWishItem(string Id, string Author, string Role, string? Keyword, string Text, int? PieceIndex, string? OwnerId, DateTimeOffset CreatedAt, string? FutureNote = null, int? JoinYear = null, string? AvatarUrl = null, string? Hope2027 = null);
record CreateBicWishRequest(string? Text, string? Author, string? Role, string? Keyword, int? PieceIndex, string? OwnerId, string? FutureNote = null, int? JoinYear = null, string? AvatarUrl = null, string? Hope2027 = null);
record UpdateBicWishRequest(string? Text, string? Author, string? Role, string? Keyword, string? OwnerId, string? FutureNote = null, int? JoinYear = null, string? AvatarUrl = null, string? Hope2027 = null);
record BicWishEvent(string Action, BicWishItem? Wish, string Id);
