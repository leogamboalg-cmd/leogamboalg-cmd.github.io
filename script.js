// ===== Helpers =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const EMAIL = "leogamboalg06@gmail.com";

// ===== Year =====
$("#year").textContent = new Date().getFullYear();

// ===== Cursor glow follows mouse =====
const glow = $("#cursorGlow");
window.addEventListener("mousemove", (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
});

// ===== Copy email buttons =====
function toast(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.style.opacity = "1";
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => (t.textContent = ""), 2200);
}

async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        // fallback
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
    }
}

async function handleCopyEmail() {
    const ok = await copyText(EMAIL);
    toast(ok ? "Copied email ✅" : "Couldn’t copy 😭");
}

$("#copyEmailBtn")?.addEventListener("click", handleCopyEmail);
$("#copyEmailBtn2")?.addEventListener("click", handleCopyEmail);

// ===== Copy message as email draft =====
$("#copyDraftBtn")?.addEventListener("click", async () => {
    const name = ($("#msgName")?.value || "").trim() || "Hi Leonardo";
    const body = ($("#msgBody")?.value || "").trim() || "I wanted to reach out about...";
    const draft =
        `To: ${EMAIL}
Subject: Portfolio Contact

${name},

${body}

Best,
(Your name)`;

    const ok = await copyText(draft);
    toast(ok ? "Email draft copied ✅" : "Couldn’t copy 😭");
});

// ===== Theme toggle (dark <-> slightly brighter) =====
let bright = false;
$("#themeBtn")?.addEventListener("click", () => {
    bright = !bright;
    document.documentElement.style.setProperty("--bg", bright ? "#05060e" : "#070812");
    document.documentElement.style.setProperty("--card", bright ? "rgba(255,255,255,.08)" : "rgba(255,255,255,.06)");
    document.documentElement.style.setProperty("--card2", bright ? "rgba(255,255,255,.12)" : "rgba(255,255,255,.09)");
    $("#themeBtn .btn__icon").textContent = bright ? "☀" : "☾";
});

// ===== Tilt effect for project cards =====
function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }

$$("[data-tilt]").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        const rotY = clamp((x - 0.5) * 14, -10, 10);
        const rotX = clamp((0.5 - y) * 14, -10, 10);
        card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-2px)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });
});

// ===== Smooth scroll offset for fixed nav =====
$$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
        const href = a.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top, behavior: "smooth" });
    });
});

// ===== Terminal typing vibe (tiny animation) =====
const term = $("#terminal");
if (term) {
    const original = term.textContent.trimEnd();
    let i = 0;
    term.textContent = "";
    const tick = () => {
        i += Math.floor(Math.random() * 4) + 2;
        term.textContent = original.slice(0, i);
        if (i < original.length) requestAnimationFrame(tick);
    };
    setTimeout(() => requestAnimationFrame(tick), 200);
}