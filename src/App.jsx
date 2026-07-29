import { useEffect, useState, useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Droplet, Flame, Beef, Wheat, Nut, ShoppingCart, ChevronRight } from "lucide-react";
import { supabase } from "./lib/supabaseClient";

/* ---------------------------------------------------------------
   HELPERS
--------------------------------------------------------------- */

// Portion scale — bumps every meal ~15% to target a 2–3 kg gain instead of 1–2 kg
const PORTION_SCALE = 1.15;

const scaleMeal = (m) => ({
  food: m.food,
  kcal: Math.round(m.kcal * PORTION_SCALE),
  p: Math.round(m.p * PORTION_SCALE),
  c: Math.round(m.c * PORTION_SCALE),
  f: Math.round(m.f * PORTION_SCALE),
});

const sumDay = (meals) =>
  Object.values(meals).reduce((acc, raw) => {
    const m = scaleMeal(raw);
    return { kcal: acc.kcal + m.kcal, p: acc.p + m.p, c: acc.c + m.c, f: acc.f + m.f };
  }, { kcal: 0, p: 0, c: 0, f: 0 });

const slotId = (slot) => slot.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const PIE_COLORS = ["#FF4F00", "#111111", "#B3B3B3"];

/* ---------------------------------------------------------------
   COMPONENT
--------------------------------------------------------------- */

function Dashboard({ profile, onLogout }) {
  const { name, program } = profile;
  const { weeks, groceryLists, planTitle, stats } = program;
  const [tab, setTab] = useState("overview"); // overview | 1 | 2 | 3 | 4
  const [dayIdx, setDayIdx] = useState(0);

  const activeWeek = tab !== "overview" ? weeks[tab - 1] : null;
  const activeDay = activeWeek ? activeWeek.days[dayIdx] : null;
  const dayTotals = activeDay ? sumDay(activeDay.meals) : null;

  const avgMacros = useMemo(() => {
    let p = 0, c = 0, f = 0, kcal = 0, n = 0;
    weeks.forEach((w) =>
      w.days.forEach((d) => {
        const t = sumDay(d.meals);
        p += t.p; c += t.c; f += t.f; kcal += t.kcal; n += 1;
      })
    );
    return { p: p / n, c: c / n, f: f / n, kcal: kcal / n };
  }, [weeks]);

  const pieData = [
    { name: "Protein", value: Math.round(avgMacros.p * 4) },
    { name: "Carbs", value: Math.round(avgMacros.c * 4) },
    { name: "Fat", value: Math.round(avgMacros.f * 9) },
  ];

  return (
    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", background: "#F7F7F8", minHeight: "100vh", width: "100%", color: "#111111", colorScheme: "light" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid #D8D8DA", background: "#FFFFFF" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "28px 24px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ fontSize: 12, letterSpacing: 1, color: "#FF4F00", fontWeight: 700, marginBottom: 6 }}>
              1-MONTH NUTRITION PLAN
            </div>
            <button
              onClick={onLogout}
              style={{ border: "1px solid #D8D8DA", background: "#FFF", color: "#888", fontSize: 12, padding: "6px 12px", cursor: "pointer" }}
            >
              Log out
            </button>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12 }}>
            <div>
              <h1 style={{ fontSize: 34, margin: 0, fontWeight: 700, letterSpacing: -0.5 }}>
                {planTitle}
              </h1>
              <div style={{ fontSize: 13, color: "#888", marginTop: 4 }}>
                Prepared for <b style={{ color: "#111" }}>{name}</b>
              </div>
            </div>
            <div style={{ display: "flex", gap: 20, fontVariantNumeric: "tabular-nums", fontSize: 13, color: "#555" }}>
              <div><b style={{ color: "#111" }}>{stats.age}</b> yrs</div>
              <div><b style={{ color: "#111" }}>{stats.heightCm}</b> cm</div>
              <div><b style={{ color: "#111" }}>{stats.weightKg}</b> kg → <b style={{ color: "#FF4F00" }}>{stats.targetMin}–{stats.targetMax}</b> kg</div>
            </div>
          </div>
        </div>
        {/* Nav */}
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 24px", display: "flex", gap: 4, overflowX: "auto" }}>
          {[
            { id: "overview", label: "Overview" },
            { id: 1, label: "Week 1" },
            { id: 2, label: "Week 2" },
            { id: 3, label: "Week 3" },
            { id: 4, label: "Week 4" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => { setTab(t.id); setDayIdx(0); }}
              style={{
                padding: "10px 16px",
                fontSize: 14,
                fontWeight: 600,
                border: "none",
                borderBottom: tab === t.id ? "2px solid #FF4F00" : "2px solid transparent",
                background: "transparent",
                color: tab === t.id ? "#111" : "#888",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px" }}>
        {tab === "overview" ? (
          <Overview pieData={pieData} avgMacros={avgMacros} setTab={setTab} />
        ) : (
          <WeekView week={activeWeek} dayIdx={dayIdx} setDayIdx={setDayIdx} day={activeDay} totals={dayTotals} grocery={groceryLists[tab - 1]} />
        )}
      </div>


      <div style={{ borderTop: "1px solid #D8D8DA", background: "#FFFFFF" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 12, color: "#888" }}>Prepared by</span>
          <span style={{ fontFamily: "'Brush Script MT', cursive", fontSize: 26, color: "#111" }}>Oukabli Safa</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   AUTH SCREENS — login, forgot code, set new code
--------------------------------------------------------------- */

function AuthShell({ children }) {
  return (
    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", background: "#F7F7F8", minHeight: "100vh", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", colorScheme: "light" }}>
      <div style={{ background: "#FFFFFF", border: "1px solid #D8D8DA", padding: 32, width: 320 }}>
        <div style={{ fontSize: 11, letterSpacing: 1, color: "#FF4F00", fontWeight: 700, marginBottom: 6 }}>
          1-MONTH NUTRITION PLAN
        </div>
        {children}
      </div>
    </div>
  );
}

function TextField({ label, ...props }) {
  return (
    <div>
      <label style={{ fontSize: 12, color: "#888", display: "block", marginBottom: 4 }}>{label}</label>
      <input
        {...props}
        style={{ width: "100%", padding: "10px 12px", border: "1px solid #D8D8DA", fontSize: 14, marginBottom: 16, boxSizing: "border-box" }}
      />
    </div>
  );
}

function SubmitButton({ children, disabled }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      style={{ width: "100%", padding: "12px", background: disabled ? "#F0A57A" : "#FF4F00", color: "#FFF", border: "none", fontSize: 14, fontWeight: 700, cursor: disabled ? "default" : "pointer" }}
    >
      {children}
    </button>
  );
}

function Login({ onGoToForgot }) {
  const [username, setUsername] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const { data: email, error: lookupError } = await supabase.rpc("get_email_for_username", {
        lookup_username: username.trim(),
      });
      if (lookupError || !email) {
        setError("Incorrect username or code.");
        return;
      }
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password: code });
      if (signInError) {
        setError("Incorrect username or code.");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell>
      <form onSubmit={submit}>
        <h1 style={{ fontSize: 22, margin: "0 0 24px", fontWeight: 700, color: "#111" }}>Sign in to your plan</h1>

        <TextField label="Username" value={username} onChange={(e) => setUsername(e.target.value)} autoCapitalize="off" autoCorrect="off" />
        <TextField label="Code" type="password" value={code} onChange={(e) => setCode(e.target.value)} />

        {error && <div style={{ color: "#D0021B", fontSize: 12, marginBottom: 12 }}>{error}</div>}

        <SubmitButton disabled={busy}>{busy ? "Signing in…" : "Enter"}</SubmitButton>

        <div style={{ marginTop: 16, textAlign: "center" }}>
          <button
            type="button"
            onClick={onGoToForgot}
            style={{ background: "none", border: "none", color: "#888", fontSize: 12, cursor: "pointer", textDecoration: "underline" }}
          >
            Forgot your code?
          </button>
        </div>
      </form>
    </AuthShell>
  );
}

function ForgotCode({ onBack }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: window.location.origin + import.meta.env.BASE_URL,
      });
      if (resetError) {
        setError("Something went wrong. Check the email and try again.");
      } else {
        setSent(true);
      }
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <AuthShell>
        <h1 style={{ fontSize: 22, margin: "0 0 16px", fontWeight: 700, color: "#111" }}>Check your email</h1>
        <p style={{ fontSize: 13, color: "#555", lineHeight: 1.6, marginBottom: 20 }}>
          If that email matches an account, a reset link was just sent. Open it to set a new code.
        </p>
        <button
          onClick={onBack}
          style={{ background: "none", border: "none", color: "#FF4F00", fontSize: 13, cursor: "pointer", fontWeight: 600 }}
        >
          ← Back to sign in
        </button>
      </AuthShell>
    );
  }

  return (
    <AuthShell>
      <form onSubmit={submit}>
        <h1 style={{ fontSize: 22, margin: "0 0 8px", fontWeight: 700, color: "#111" }}>Reset your code</h1>
        <p style={{ fontSize: 13, color: "#555", lineHeight: 1.6, margin: "0 0 20px" }}>
          Enter the email tied to your account and we'll send you a reset link.
        </p>

        <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoCapitalize="off" autoCorrect="off" />

        {error && <div style={{ color: "#D0021B", fontSize: 12, marginBottom: 12 }}>{error}</div>}

        <SubmitButton disabled={busy}>{busy ? "Sending…" : "Send reset link"}</SubmitButton>

        <div style={{ marginTop: 16, textAlign: "center" }}>
          <button
            type="button"
            onClick={onBack}
            style={{ background: "none", border: "none", color: "#888", fontSize: 12, cursor: "pointer", textDecoration: "underline" }}
          >
            Back to sign in
          </button>
        </div>
      </form>
    </AuthShell>
  );
}

function SetNewCode({ onDone }) {
  const [code, setCode] = useState("");
  const [confirmCode, setConfirmCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (code.length < 6) {
      setError("Code must be at least 6 characters.");
      return;
    }
    if (code !== confirmCode) {
      setError("Codes don't match.");
      return;
    }
    setBusy(true);
    try {
      const { error: updateError } = await supabase.auth.updateUser({ password: code });
      if (updateError) {
        setError("Something went wrong. Try the reset link again.");
      } else {
        onDone();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell>
      <form onSubmit={submit}>
        <h1 style={{ fontSize: 22, margin: "0 0 24px", fontWeight: 700, color: "#111" }}>Set a new code</h1>

        <TextField label="New code" type="password" value={code} onChange={(e) => setCode(e.target.value)} />
        <TextField label="Confirm new code" type="password" value={confirmCode} onChange={(e) => setConfirmCode(e.target.value)} />

        {error && <div style={{ color: "#D0021B", fontSize: 12, marginBottom: 12 }}>{error}</div>}

        <SubmitButton disabled={busy}>{busy ? "Saving…" : "Save new code"}</SubmitButton>
      </form>
    </AuthShell>
  );
}

/* ---------------------------------------------------------------
   APP — auth gate, then hands off to the signed-in user's dashboard
--------------------------------------------------------------- */

export default function App() {
  const [session, setSession] = useState(undefined); // undefined = loading, null = signed out
  const [profile, setProfile] = useState(null);
  const [view, setView] = useState("login"); // login | forgot | recovery
  const [profileError, setProfileError] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));

    const { data: listener } = supabase.auth.onAuthStateChange((event, newSession) => {
      if (event === "PASSWORD_RECOVERY") {
        setView("recovery");
      }
      setSession(newSession);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session?.user) {
      setProfile(null);
      return;
    }
    setProfileError(false);
    supabase
      .from("profiles")
      .select("username, name, program")
      .eq("user_id", session.user.id)
      .single()
      .then(({ data, error }) => {
        if (error) setProfileError(true);
        else setProfile(data);
      });
  }, [session]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setView("login");
  };

  if (session === undefined) return null; // initial auth check

  if (view === "recovery") {
    return <SetNewCode onDone={() => setView("login")} />;
  }

  if (!session) {
    return view === "forgot" ? (
      <ForgotCode onBack={() => setView("login")} />
    ) : (
      <Login onGoToForgot={() => setView("forgot")} />
    );
  }

  if (profileError) {
    return (
      <AuthShell>
        <p style={{ fontSize: 13, color: "#D0021B" }}>Couldn't load your profile. Try logging out and back in.</p>
        <button onClick={handleLogout} style={{ marginTop: 12, background: "none", border: "none", color: "#FF4F00", cursor: "pointer" }}>
          Log out
        </button>
      </AuthShell>
    );
  }

  if (!profile) return null; // profile loading

  return <Dashboard profile={profile} onLogout={handleLogout} />;
}

/* ---------------------------------------------------------------
   OVERVIEW TAB

--------------------------------------------------------------- */

function Overview({ pieData, avgMacros, setTab }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 20 }}>
      <div style={{ display: "grid", gap: 20 }}>
        <Card>
          <SectionLabel>Daily Target</SectionLabel>
          <div style={{ display: "flex", gap: 28, marginTop: 12, flexWrap: "wrap" }}>
            <Stat icon={<Flame size={16} />} label="Calories" value={Math.round(avgMacros.kcal)} unit="kcal" />
            <Stat icon={<Beef size={16} />} label="Protein" value={Math.round(avgMacros.p)} unit="g" />
            <Stat icon={<Wheat size={16} />} label="Carbs" value={Math.round(avgMacros.c)} unit="g" />
            <Stat icon={<Nut size={16} />} label="Fat" value={Math.round(avgMacros.f)} unit="g" />
          </div>
          <p style={{ fontSize: 13, color: "#555", lineHeight: 1.6, marginTop: 16 }}>
            This is roughly 600–700 kcal above your maintenance level — larger than a typical lean-gain surplus,
            built specifically to land 2–3 kg gain over the month. Protein sits at about 2 g per kg body weight,
            high enough to keep the gain mostly lean tissue rather than pure fat, even without training yet.
          </p>
        </Card>

        <Card>
          <SectionLabel>Why This Plan Works</SectionLabel>
          <ul style={{ fontSize: 13, color: "#333", lineHeight: 1.8, paddingLeft: 18, margin: "12px 0 0" }}>
            <li>Deliberate surplus, still mostly-lean — sized for 2–3 kg over the month, not a fast bulk.</li>
            <li>Protein at every meal supports muscle retention/building even without gym work.</li>
            <li>Home-cooked lunches and dinners replace most fast food, cutting hidden sugar and oil.</li>
            <li>Eating-out days include smarter swaps (grilled instead of fried, salad instead of fries).</li>
            <li>Consistent meal timing (6 slots/day) prevents the extreme hunger that leads to junk snacking.</li>
          </ul>
        </Card>

        <Card accent>
          <SectionLabel light>Starting the Gym in September</SectionLabel>
          <ul style={{ fontSize: 13, color: "#fff", lineHeight: 1.8, paddingLeft: 18, margin: "12px 0 0", opacity: 0.9 }}>
            <li>Raise calories another 200–300 kcal/day once training starts (~2900–3000 kcal).</li>
            <li>Push protein to 1.8–2.2 g/kg bodyweight (~120–150g), split across meals.</li>
            <li>Add a post-workout meal or shake within ~2 hours of training (protein + carbs).</li>
            <li>Increase carbs specifically around training days for energy and recovery.</li>
            <li>Raise water intake to 3–3.5 L/day to match increased activity.</li>
          </ul>
        </Card>
      </div>

      <div style={{ display: "grid", gap: 20, alignContent: "start" }}>
        <Card>
          <SectionLabel>Macro Split (avg. day)</SectionLabel>
          <div style={{ height: 200 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} dataKey="value" innerRadius={55} outerRadius={80} paddingAngle={3}>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i]} stroke="none" />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, fontSize: 12, marginTop: -8 }}>
            {pieData.map((d, i) => (
              <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 8, height: 8, background: PIE_COLORS[i], display: "inline-block" }} />
                {d.name}
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionLabel>Hydration</SectionLabel>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
            <Droplet size={20} color="#FF4F00" />
            <div style={{ fontSize: 28, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>2.5 L</div>
            <div style={{ fontSize: 12, color: "#888" }}>target / day</div>
          </div>
          <div style={{ display: "flex", gap: 4, marginTop: 10 }}>
            {Array.from({ length: 10 }, (_, i) => (
              <div key={i} style={{ flex: 1, height: 20, background: i < 6 ? "#FF4F00" : "#E5E5E5" }} />
            ))}
          </div>
          <p style={{ fontSize: 12, color: "#666", marginTop: 10, lineHeight: 1.6 }}>
            Currently ~1.5 L/day. Add one glass with each meal and one between meals to reach 2.5 L — rising to
            3–3.5 L once gym sessions start in September.
          </p>
        </Card>

        <Card>
          <SectionLabel>Meal Rhythm</SectionLabel>
          <div style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 13 }}>
            {["Breakfast", "Morning Snack", "Lunch", "Afternoon Snack", "Dinner", "Evening Snack (optional)"].map((m) => (
              <div
                key={m}
                onClick={() => {
                  setTab(1);
                  setTimeout(() => {
                    document.getElementById(slotId(m))?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }, 80);
                }}
                style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #EEE", paddingBottom: 6, cursor: "pointer" }}
              >
                <span style={{ color: "#333" }}>{m}</span>
                <ChevronRight size={14} color="#BBB" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   WEEK TAB
--------------------------------------------------------------- */

function WeekView({ week, dayIdx, setDayIdx, day, totals, grocery }) {
  return (
    <div>
      <Card style={{ marginBottom: 20 }}>
        <SectionLabel>Week {week.id} Focus</SectionLabel>
        <div style={{ fontSize: 18, fontWeight: 600, marginTop: 6 }}>{week.theme}</div>
      </Card>

      {/* Day pills */}
      <div style={{ display: "flex", gap: 6, overflowX: "auto", marginBottom: 20 }}>
        {week.days.map((d, i) => (
          <button
            key={d.day}
            onClick={() => setDayIdx(i)}
            style={{
              padding: "8px 14px",
              fontSize: 13,
              fontWeight: 600,
              border: i === dayIdx ? "1px solid #FF4F00" : "1px solid #D8D8DA",
              background: i === dayIdx ? "#FF4F00" : "#FFF",
              color: i === dayIdx ? "#FFF" : "#333",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            {d.day.slice(0, 3)}
          </button>
        ))}
      </div>

      {/* Daily totals bar */}
      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div>
            <SectionLabel>{day.day} — Daily Total</SectionLabel>
            <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4, fontVariantNumeric: "tabular-nums" }}>
              {totals.kcal} <span style={{ fontSize: 14, fontWeight: 400, color: "#888" }}>kcal</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 20, fontVariantNumeric: "tabular-nums" }}>
            <MiniStat label="Protein" value={totals.p} color="#FF4F00" />
            <MiniStat label="Carbs" value={totals.c} color="#111" />
            <MiniStat label="Fat" value={totals.f} color="#B3B3B3" />
          </div>
        </div>
        <div style={{ display: "flex", height: 8, marginTop: 14, borderRadius: 0, overflow: "hidden" }}>
          <div style={{ width: `${(totals.p * 4 / totals.kcal) * 100}%`, background: "#FF4F00" }} />
          <div style={{ width: `${(totals.c * 4 / totals.kcal) * 100}%`, background: "#111" }} />
          <div style={{ width: `${(totals.f * 9 / totals.kcal) * 100}%`, background: "#B3B3B3" }} />
        </div>
      </Card>

      {/* Meal cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14, marginBottom: 24 }}>
        {Object.entries(day.meals).map(([slot, raw]) => {
          const m = scaleMeal(raw);
          return (
            <Card key={slot} id={slotId(slot)}>
              <SectionLabel>{slot}</SectionLabel>
              <div style={{ fontSize: 14, color: "#222", lineHeight: 1.5, margin: "8px 0 4px" }}>{m.food}</div>
              <div style={{ fontSize: 11, color: "#FF4F00", marginBottom: 8 }}>Portion increased ~15% for the 2–3 kg goal</div>
              <div style={{ display: "flex", gap: 14, fontSize: 12, color: "#666", fontVariantNumeric: "tabular-nums", borderTop: "1px solid #EEE", paddingTop: 10 }}>
                <span><b style={{ color: "#111" }}>{m.kcal}</b> kcal</span>
                <span><b style={{ color: "#111" }}>{m.p}</b>g P</span>
                <span><b style={{ color: "#111" }}>{m.c}</b>g C</span>
                <span><b style={{ color: "#111" }}>{m.f}</b>g F</span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Grocery list */}
      <Card>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <ShoppingCart size={16} color="#FF4F00" />
          <SectionLabel>Week {week.id} Grocery List</SectionLabel>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginTop: 14 }}>
          {Object.entries(grocery).map(([cat, items]) => (
            <div key={cat}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#FF4F00", marginBottom: 6 }}>{cat}</div>
              <ul style={{ fontSize: 13, color: "#333", lineHeight: 1.7, paddingLeft: 16, margin: 0 }}>
                {items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ---------------------------------------------------------------
   PRIMITIVES
--------------------------------------------------------------- */

function Card({ children, accent, style, id }) {
  return (
    <div
      id={id}
      style={{
        background: accent ? "#111111" : "#FFFFFF",
        border: accent ? "none" : "1px solid #D8D8DA",
        padding: 20,
        scrollMarginTop: 100,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ children, light }) {
  return (
    <div style={{ fontSize: 11, letterSpacing: 1, fontWeight: 700, color: light ? "#FF4F00" : "#888", textTransform: "uppercase" }}>
      {children}
    </div>
  );
}

function Stat({ icon, label, value, unit }) {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#FF4F00" }}>
        {icon}
        <span style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</span>
      </div>
      <div style={{ fontSize: 24, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
        {value} <span style={{ fontSize: 12, fontWeight: 400, color: "#888" }}>{unit}</span>
      </div>
    </div>
  );
}

function MiniStat({ label, value, color }) {
  return (
    <div style={{ textAlign: "right" }}>
      <div style={{ fontSize: 10, color: "#888", textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontSize: 16, fontWeight: 700, color }}>{value}g</div>
    </div>
  );
}
