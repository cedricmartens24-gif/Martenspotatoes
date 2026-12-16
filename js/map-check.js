(function(){var hit=false;
function mark(){var b=document.querySelector('.mapbox');if(b)b.classList.add('blocked')}
document.addEventListener('securitypolicyviolation',function(e){if(String(e.blockedURI).indexOf('google')>-1){hit=true;mark()}});
document.addEventListener('DOMContentLoaded',function(){if(hit)mark()});
})();
