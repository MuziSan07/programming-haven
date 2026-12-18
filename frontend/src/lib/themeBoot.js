// Shared by the server layout and the client theme hook, so it must stay free of "use client".
export const THEME_KEY = "haven_theme";
export const THEME_IDS = ["navy", "carbon", "paper"];

// The public website is always navy. A saved theme applies only inside the app, under these paths.
export const APP_PREFIXES = [
  "/admin", "/badges", "/books", "/career", "/coach", "/community", "/contests", "/daily", "/dashboard", "/dsa",
  "/duels", "/flashcards", "/groups", "/hackathons", "/interview", "/leagues", "/learn", "/mind", "/mirror",
  "/projects", "/questions", "/rounds", "/seeker", "/settings", "/skills", "/tests", "/vetting",
];

// Runs inline in <head> before React loads: on app pages, applies the saved theme so nothing flashes
export const THEME_BOOT_SCRIPT = `try{var p=location.pathname,a=${JSON.stringify(APP_PREFIXES)},app=false;for(var i=0;i<a.length;i++){if(p===a[i]||p.indexOf(a[i]+"/")===0){app=true;break}}var t=localStorage.getItem("${THEME_KEY}");if(app&&${JSON.stringify(THEME_IDS)}.indexOf(t)>-1)document.documentElement.setAttribute("data-theme",t)}catch(e){}`;
