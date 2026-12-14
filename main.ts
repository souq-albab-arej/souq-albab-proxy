const TARGET = "https://souq-albab.pages.dev";

Deno.serve(async (req: Request): Promise<Response> => {
  const url = new URL(req.url);
  if (
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/uploads/")
  ) {
    const headers = new Headers(req.headers);
    headers.delete("host");
    const hasBody = req.method !== "GET" && req.method !== "HEAD";
    return await fetch(TARGET + url.pathname + url.search, {
      method: req.method,
      headers,
      body: hasBody ? await req.arrayBuffer() : undefined,
      redirect: "manual",
    });
  }
  return new Response(
    `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>سوق الباب</title>
</head>
<body>
  <h1>سوق الباب</h1>
  <p>الخادم يعمل.</p>
</body>
</html>`,
    { headers: { "content-type": "text/html; charset=utf-8" } },
  );
});
