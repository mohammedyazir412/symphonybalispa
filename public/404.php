<?php
// Apache on this host ignores "ErrorDocument 404" in .htaccess, so missing
// URLs are rewritten here instead. Serve the Next.js 404 page with a real 404.
http_response_code(404);
header('Content-Type: text/html; charset=utf-8');
readfile(__DIR__ . '/404.html');
