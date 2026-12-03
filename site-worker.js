const PRICING = "/uk-glp1-price-comparison";

const HOLDING = `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Under construction | UnderstandGLP1</title>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Outfit:wght@400;500&display=swap" rel="stylesheet">
<style>
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f4f8f4;color:#1f3a2b;font-family:Outfit,sans-serif;text-align:center}
  main{max-width:34rem;padding:2rem}
  h1{font-family:'Instrument Serif',serif;font-weight:400;font-size:2.6rem;line-height:1.15}
  p{line-height:1.6}
  a{display:inline-block;margin-top:1rem;padding:.8rem 1.4rem;border-radius:999px;background:#1f5c3f;color:#fff;text-decoration:none;font-weight:500}
</style>
</head>
<body>
<main>
  <h1>We're under construction and will be back in 2027, bigger and better.</h1>
  <p>In the meantime, our UK price comparison is still available.</p>
  <a href="${PRICING}">Compare UK GLP-1 prices</a>
</main>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;

    if (path === "/") {
      return new Response(HOLDING, {
        headers: { "content-type": "text/html; charset=UTF-8", "cache-control": "no-store" }
      });
    }

    const isPricing = path === PRICING || path === PRICING + ".html";
    const isAsset = /\.(css|js|png|jpe?g|webp|gif|svg|ico|woff2?|txt|xml)$/i.test(path);

    if (isPricing || isAsset) return env.ASSETS.fetch(request);

    return Response.redirect(new URL("/", request.url).href, 302);
  }
};
