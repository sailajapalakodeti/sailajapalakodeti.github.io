---
title: Sample post
description: One or two sentences that say what the reader will learn.
date: 2026-12-31
tags: [C#, SQL]
draft: true
relatedVideo: sample-video
---

This is a template. Copy this file, rename it (the file name becomes the address), and replace the text. Set `draft: false` when it is ready to publish.

## Code blocks

Name the language after the three backticks to get highlighting.

```csharp
public async Task<Order?> FindAsync(int id, CancellationToken ct)
{
    // Returns null when the order does not exist.
    return await db.Orders.FirstOrDefaultAsync(o => o.Id == id, ct);
}
```

```sql
SELECT CustomerId, COUNT(*) AS Orders
FROM dbo.Orders
WHERE CreatedAt >= '2026-01-01'
GROUP BY CustomerId;
```

```json
{ "Logging": { "LogLevel": { "Default": "Information" } } }
```

```yaml
services:
  cache:
    image: redis:8
```

```bash
dotnet test --configuration Release
```

## Lists and links

- Link to a page: [my resume](/resume/)
- Link to a site: [.NET documentation](https://learn.microsoft.com/dotnet/)
