// Full-screen loader shown on every page load: the gold logo turns in the
// centre, then the overlay fades out once the page has finished loading.
// It is plain server-rendered markup plus a tiny inline script, so it appears
// with the first paint and hides without waiting for React to hydrate.
// The script only sets data-loaded on <html> (never touches React's DOM).

const MIN_VISIBLE_MS = 1600;
const MAX_VISIBLE_MS = 6000;

const hideScript = `(function(){
var d=document.documentElement,s=Date.now(),done=false;
function hide(){if(done)return;done=true;
setTimeout(function(){d.setAttribute("data-loaded","")},Math.max(0,${MIN_VISIBLE_MS}-(Date.now()-s)));}
if(document.readyState==="complete")hide();else window.addEventListener("load",hide);
setTimeout(hide,${MAX_VISIBLE_MS});
})();`;

export default function PageLoader() {
  return (
    <>
      <div id="page-loader" aria-hidden="true">
        <div className="page-loader__inner">
          <div className="page-loader__stage">
            <span className="page-loader__glow" />
            {/* eslint-disable-next-line @next/next/no-img-element -- must paint before hydration */}
            <img
              className="page-loader__logo"
              src="/images/_opt/logo-384.webp"
              alt=""
              width={120}
              height={96}
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: hideScript }} />
    </>
  );
}
