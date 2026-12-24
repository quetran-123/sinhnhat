using System.Text.Json;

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

app.MapGet("/api/bic/wishes", async () =>
{
    await fileLock.WaitAsync();
    try
    {
        var wishes = await ReadWishesFromAsync(bicWishesFilePath);
        return Results.Ok(wishes.OrderByDescending(w => w.CreatedAt));
    }
    finally
    {
        fileLock.Release();
    }
});

app.MapPost("/api/bic/wishes", async (CreateWishRequest request) =>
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

    var newWish = new WishItem(
        Id: Guid.NewGuid().ToString("N")[..8],
        Text: trimmed,
        Author: string.IsNullOrWhiteSpace(request.Author) ? "Thành viên BIC Cửu Long" : request.Author.Trim(),
        CreatedAt: DateTimeOffset.UtcNow
    );

    await fileLock.WaitAsync();
    try
    {
        var wishes = await ReadWishesFromAsync(bicWishesFilePath);
        wishes.Insert(0, newWish);
        await SaveWishesToAsync(bicWishesFilePath, wishes);
    }
    finally
    {
        fileLock.Release();
    }

    return Results.Created($"/api/bic/wishes/{newWish.Id}", newWish);
});

var port = Environment.GetEnvironmentVariable("PORT") ?? "5000";
app.Run($"http://0.0.0.0:{port}");

record WishItem(string Id, string Text, string Author, DateTimeOffset CreatedAt);
record CreateWishRequest(string? Text, string? Author);
