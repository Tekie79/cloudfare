export default {
  async fetch(request) {

    const log = {
      ip: request.headers.get("CF-Connecting-IP"),
      country: request.headers.get("CF-IPCountry"),
      userAgent: request.headers.get("User-Agent"),
      time: new Date().toISOString()
    };

    console.log(JSON.stringify(log));

    const html = `
    <!DOCTYPE html>
    <html>
    <head>

      <title>Shared Photo</title>

      <!-- Microsoft Clarity -->
     <script type="text/javascript">
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "woryznoi84");
	</script>

    </head>

    <body>

      <h2>Photo Preview</h2>

      <img src="https://picsum.photos/700"
           width="700">

    </body>
    </html>
    `;

    return new Response(html, {
      headers: {
        "content-type": "text/html"
      }
    });
  }
}