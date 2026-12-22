<template>
    <div class="public-site">
        <header class="site-header">
            <nav class="site-container site-nav" aria-label="Main navigation">
                <router-link to="/" class="site-brand">
                    <span class="brand-mark" aria-hidden="true"><i class="iconfont icon-r-love"></i></span>
                    Hospital Management
                </router-link>
                <router-link to="/login" class="nav-login">Log in <i class="el-icon-right" aria-hidden="true"></i></router-link>
            </nav>
        </header>

        <main v-if="!demo" class="site-container">
            <section class="site-hero" aria-labelledby="hero-title">
                <div class="hero-copy">
                    <span class="site-kicker">Hospital operations platform</span>
                    <h1 id="hero-title">One place to<br class="desktop-break"> manage care.</h1>
                    <p>Coordinate appointments, consultations and hospital operations across dedicated workspaces for administrators, doctors and patients.</p>
                    <div class="hero-actions">
                        <router-link to="/demo" class="site-button">Explore demo <i class="el-icon-right" aria-hidden="true"></i></router-link>
                        <router-link to="/login" class="site-button secondary">Log in</router-link>
                    </div>
                </div>
                <img class="hero-photo" :src="heroImage" width="1536" height="1024"
                    alt="Two hospital clinicians reviewing a tablet at a nurses' station">
            </section>

            <section class="workspaces" aria-labelledby="workspaces-title">
                <h2 id="workspaces-title">What you can do</h2>
                <div class="role-grid">
                    <article v-for="role in roles" :key="role.name" class="role-card">
                        <span class="role-icon" :class="role.tint"><i :class="role.icon" aria-hidden="true"></i></span>
                        <h3>{{ role.title }}</h3>
                        <p>{{ role.summary }}</p>
                    </article>
                </div>
            </section>
        </main>

        <main v-else class="site-container demo-main">
            <router-link to="/" class="home-link"><i class="el-icon-back" aria-hidden="true"></i> Back to home</router-link>
            <div class="demo-heading">
                <h1>Explore the demo</h1>
                <p>Choose an account to sign in to a workspace populated with fictional hospital records.</p>
            </div>
            <div class="role-grid">
                <article v-for="role in roles" :key="role.name" class="role-card demo-card">
                    <span class="role-icon" :class="role.tint"><i :class="role.icon" aria-hidden="true"></i></span>
                    <h2>{{ role.title }}</h2>
                    <p>{{ role.summary }}</p>
                    <dl class="demo-credentials">
                        <div><dt>Account ID</dt><dd>{{ role.id }}</dd></div>
                        <div><dt>Password</dt><dd>{{ demoPassword }}</dd></div>
                    </dl>
                    <button type="button" class="site-button" :disabled="Boolean(signingIn)" @click="openDemo(role)">
                        {{ signingIn === role.name ? "Signing in…" : "Continue as " + role.name }}
                        <i class="el-icon-right" aria-hidden="true"></i>
                    </button>
                </article>
            </div>
            <p v-if="signInError" class="demo-error" role="alert">{{ signInError }}</p>
        </main>
    </div>
</template>

<script>
import heroImage from "@/assets/hospital-team.jpg";
import { signIn } from "@/utils/signIn.js";

const roles = [
    {
        name: "Admin",
        title: "Administrator",
        id: "22401717",
        icon: "el-icon-s-grid",
        tint: "mint",
        summary: "Manage staff and patient records, doctor rosters, beds, pharmacy stock and exam catalogues. Track activity on the dashboard."
    },
    {
        name: "Doctor",
        title: "Doctor",
        id: "1000",
        icon: "el-icon-first-aid-kit",
        tint: "blue",
        summary: "Review your appointments, document consultations, order tests, prescribe medication and manage admissions."
    },
    {
        name: "Patient",
        title: "Patient",
        id: "2000",
        icon: "el-icon-user",
        tint: "peach",
        summary: "Book a visit by department, review appointments and bed stays, download visit reports and pay outstanding fees."
    }
];

export default {
    name: "PublicSite",
    props: {
        demo: Boolean
    },
    data() {
        return {
            heroImage,
            roles,
            demoPassword: "123456",
            signingIn: "",
            signInError: ""
        };
    },
    methods: {
        async openDemo(role) {
            if (this.signingIn) return;
            this.signingIn = role.name;
            this.signInError = "";
            try {
                const destination = await signIn(role.name, role.id, this.demoPassword);
                if (this.demo) this.$router.push(destination);
            } catch (error) {
                this.signInError = error.message || "Unable to open the demo. Please try again.";
            } finally {
                this.signingIn = "";
            }
        }
    }
};
</script>

<style scoped>
.public-site {
    --ink: #17332f;
    --green: #0e5b4e;
    --muted: #4c625e;
    min-height: 100%;
    padding-bottom: 60px;
    background: #f7f8f3;
    color: var(--ink);
}

.site-container {
    width: min(1140px, calc(100% - 64px));
    margin-inline: auto;
}

.site-header {
    background: #fff;
    border-bottom: 1px solid #dce6de;
}

.site-nav,
.site-brand,
.nav-login,
.hero-actions,
.home-link {
    display: flex;
    align-items: center;
}

.site-nav { min-height: 76px; justify-content: space-between; gap: 16px; }
.site-brand { gap: 11px; font-size: 17px; font-weight: 700; }
.site-brand, .nav-login, .home-link { color: var(--green); text-decoration: none; }
.nav-login, .home-link { gap: 9px; font-size: 14px; font-weight: 700; }
.nav-login:hover, .home-link:hover { text-decoration: underline; }

.brand-mark, .role-icon {
    display: inline-grid;
    place-items: center;
    flex: 0 0 auto;
    width: 40px;
    height: 40px;
    border-radius: 11px;
    font-size: 21px;
}

.brand-mark { background: var(--green); color: white; }
.brand-mark i { font-size: 21px; }
.site-hero {
    display: grid;
    grid-template-columns: 0.92fr 1.08fr;
    align-items: center;
    gap: clamp(28px, 5vw, 76px);
    padding-block: clamp(40px, 6vw, 90px);
}

.site-kicker {
    display: block;
    margin-bottom: 17px;
    color: var(--green);
    font-size: 12px;
    font-weight: 750;
    letter-spacing: 0.13em;
    text-transform: uppercase;
}

h1, .workspaces h2 {
    font-family: Georgia, "Times New Roman", serif;
    font-weight: 500;
}

.hero-copy h1 { font-size: clamp(49px, 6.25vw, 92px); line-height: 0.99; letter-spacing: -0.06em; }
.hero-copy p, .demo-heading p { max-width: 430px; margin-top: 22px; color: var(--muted); font-size: 17px; line-height: 1.65; }
.hero-actions { flex-wrap: wrap; gap: 12px; margin-top: 29px; }
.hero-photo { display: block; width: 100%; height: auto; aspect-ratio: 1.28; object-fit: cover; border-radius: 20px; }

.site-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    min-height: 46px;
    padding: 10px 19px;
    border: 1px solid var(--green);
    border-radius: 8px;
    background: var(--green);
    color: #fff;
    font: inherit;
    font-size: 14px;
    font-weight: 700;
    text-decoration: none;
    cursor: pointer;
}

.site-button:hover:not(:disabled) { background: #083f36; color: #fff; }
.site-button.secondary { background: transparent; color: var(--green); }
.site-button.secondary:hover { background: #e4eee8; color: var(--green); }
.site-button:disabled { opacity: 0.65; cursor: wait; }
.public-site :focus-visible { outline: 2px solid #0d7668; outline-offset: 4px; }

.workspaces { border-top: 1px solid #dce6de; padding-top: 28px; }
.workspaces h2 { font-size: clamp(29px, 4vw, 43px); letter-spacing: -0.045em; margin-bottom: 18px; }
.role-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.role-card { padding: 23px; border: 1px solid #dce6de; border-radius: 14px; background: #fff; }
.role-icon.mint { background: #e1f0e8; color: #205d4a; }
.role-icon.blue { background: #e4edf5; color: #265d78; }
.role-icon.peach { background: #f8eee4; color: #92552e; }
.role-card h2, .role-card h3 { margin-top: 15px; font-size: 19px; }
.role-card p { margin-top: 8px; color: var(--muted); font-size: 14px; line-height: 1.65; }

.demo-main { padding-top: 34px; }
.home-link { width: fit-content; }
.demo-heading { margin: 42px 0 28px; }
.demo-heading h1 { font-size: clamp(44px, 7vw, 76px); line-height: 1; letter-spacing: -0.055em; }
.demo-heading p { max-width: 550px; margin-top: 14px; }
.demo-card { display: flex; flex-direction: column; align-items: flex-start; }
.demo-card p { flex: 1; }
.demo-credentials { width: 100%; margin-block: 22px 18px; padding: 12px 14px; border-radius: 8px; background: #f3f6f1; }
.demo-credentials div { display: flex; justify-content: space-between; gap: 8px; padding-block: 4px; font-size: 14px; }
.demo-credentials dt { color: var(--muted); }
.demo-credentials dd { font-family: Consolas, monospace; font-weight: 700; }
.demo-card button { width: 100%; }
.demo-error { margin-top: 18px; color: #9f2436; }

@media (max-width: 820px) {
    .site-container { width: calc(100% - 40px); }
    .site-hero { grid-template-columns: 1fr; }
    .desktop-break { display: none; }
    .hero-photo { aspect-ratio: 1.55; }
    .role-grid { grid-template-columns: 1fr; }
}

@media (max-width: 380px) {
    .site-container { width: calc(100% - 28px); }
    .site-brand { font-size: 14px; }
}
</style>
