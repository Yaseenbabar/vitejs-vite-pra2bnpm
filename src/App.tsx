import { useState, useEffect, useRef, useCallback } from "react";

// ═══════════════════════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════════════════════
const LEVELS = [
  { id:"beginner",     label:"Beginner",     urdu:"ابتدائی",  icon:"🌱", color:"#22c55e", dark:"#166534", bg:"#050f07" },
  { id:"intermediate", label:"Intermediate", urdu:"درمیانہ",  icon:"🔥", color:"#f97316", dark:"#9a3412", bg:"#100700" },
  { id:"expert",       label:"Expert",       urdu:"ماہر",     icon:"⚡", color:"#a855f7", dark:"#6b21a8", bg:"#090512" },
];

const CATEGORIES = ["All","Chest","Back","Legs","Core","Cardio","Arms","Shoulders"];

const EXERCISES = {
  beginner:[
    {id:1,  name:"Wall Push-Up",         urdu:"وال پش اپ",        cat:"Chest",     muscles:"Chest, Triceps",             sets:3, reps:"10-12", rest:60, cal:5,  emoji:"🏋️", desc:"Deewar ke saamne khade ho. Haath deewar par rakh kar chest ko touch karo aur wapas aao.", steps:["2 feet door deewar se khade ho","Haath shoulder height par rakh","Chest ko deewar ki taraf le jao","Wapas push karo"], tip:"Beginners ke liye best — joints par pressure nahi"},
    {id:2,  name:"Bodyweight Squat",     urdu:"بیٹھک",            cat:"Legs",      muscles:"Quads, Glutes, Hamstrings",  sets:3, reps:"15",    rest:60, cal:8,  emoji:"🦵", desc:"Seedhe khade ho, pair shoulder width par. Kursi par baithne jaisa neeche jao.", steps:["Pair shoulder width par","Haath aage rakho","Ghutne 90° tak neeche","Wapas khade ho"], tip:"Ghutne paon ki ungli se aage nahi jaane chahiye"},
    {id:3,  name:"Plank Hold",           urdu:"پلینک",            cat:"Core",      muscles:"Core, Shoulders",            sets:3, reps:"20s",   rest:45, cal:4,  emoji:"💪", desc:"Push-up position mein aao aur body ko seedhi line mein rakho.", steps:["Forearms zameen par","Body bilkul seedhi","Hips na upar na neeche","Saans lena band mat karo"], tip:"20 second se shuru karo, har hafte 5 sec badhao"},
    {id:4,  name:"Jumping Jacks",        urdu:"جمپنگ جیک",        cat:"Cardio",   muscles:"Full Body",                  sets:3, reps:"20",    rest:30, cal:10, emoji:"🤸", desc:"Ek jagah khade ho aur haath aur pair ek saath faelao aur band karo.", steps:["Seedhe khade ho","Jump karo aur pair door karo","Haath upar le jao","Wapas start position"], tip:"Warm-up ke liye perfect exercise"},
    {id:5,  name:"Glute Bridge",         urdu:"گلوٹ برج",         cat:"Legs",      muscles:"Glutes, Hamstrings",         sets:3, reps:"15",    rest:45, cal:5,  emoji:"🍑", desc:"Peeth ke bal leto, ghutne mo'ro, aur kamar ko upar utha'o.", steps:["Peeth ke bal leto","Ghutne 90° moro","Haath side mein","Kamar ko upar utha'o"], tip:"Har repetition mein 2 second rok'o"},
    {id:6,  name:"Knee Push-Up",         urdu:"گھٹنا پش اپ",      cat:"Chest",    muscles:"Chest, Triceps",             sets:3, reps:"10",    rest:60, cal:6,  emoji:"💪", desc:"Ghutne zameen par rakh kar push-up karo.", steps:["Ghutne zameen par","Haath shoulder width","Chest ko zameen ke qareeb le jao","Wapas push karo"], tip:"Regular push-up se pehle yeh seekho"},
    {id:7,  name:"Standing Calf Raise",  urdu:"کاف ریز",          cat:"Legs",      muscles:"Calves",                     sets:3, reps:"20",    rest:30, cal:3,  emoji:"🦶", desc:"Khade ho kar paon ki ungliyon par utha'o.", steps:["Seedhe khade ho","Paon ki ungliyon par utha'o","2 second rok'o","Dheere neeche aao"], tip:"Balance ke liye deewar pakad sakte ho"},
    {id:8,  name:"Superman Hold",        urdu:"سپرمین ہولڈ",      cat:"Back",      muscles:"Lower Back, Glutes",         sets:3, reps:"12",    rest:45, cal:4,  emoji:"🦸", desc:"Pet ke bal leto aur haath pair ek saath utha'o.", steps:["Pet ke bal leto","Haath aage stretch karo","Haath aur pair ek saath utha'o","3 second rok'o"], tip:"Back pain se bachao ke liye must"},
    {id:9,  name:"Tricep Dips (Chair)",  urdu:"ٹرائیسپ ڈپس",     cat:"Arms",      muscles:"Triceps, Shoulders",         sets:3, reps:"10",    rest:60, cal:6,  emoji:"💺", desc:"Kursi ke kinare haath rakh kar body ko upar neeche karo.", steps:["Kursi ke peeche haath rakh'o","Paon aage rakho","Body ko neeche le jao","Wapas push karo"], tip:"Haath kaafi wide rakho"},
    {id:10, name:"Bird Dog",             urdu:"برڈ ڈاگ",          cat:"Core",      muscles:"Core, Back, Balance",        sets:3, reps:"10/side",rest:45, cal:4,  emoji:"🐕", desc:"Char paon position mein ek haath aur doosre taraf ka pair barabar utha'o.", steps:["Haath aur ghutne zameen par","Seedha haath aage","Doosra pair peeche","5 second rok'o"], tip:"Balance improve karta hai"},
  ],
  intermediate:[
    {id:11, name:"Push-Up",              urdu:"پش اپ",            cat:"Chest",     muscles:"Chest, Triceps, Core",       sets:4, reps:"15-20", rest:60, cal:10, emoji:"🏋️", desc:"Classic push-up — haath shoulder width par, body seedhi line mein.", steps:["Haath shoulder width par","Body seedhi rakho","Chest ko zameen ke qareeb","Ek dum push karo"], tip:"Elbow ko 45° angle par rakho"},
    {id:12, name:"Jump Squat",           urdu:"جمپ اسکواٹ",       cat:"Legs",      muscles:"Quads, Glutes, Calves",      sets:4, reps:"15",    rest:60, cal:15, emoji:"🦘", desc:"Squat karo phir powerful jump karo.", steps:["Normal squat position","Neeche jao","Ek dam jump karo","Soft landing"], tip:"Landing mein ghutne moray rakho"},
    {id:13, name:"Pike Push-Up",         urdu:"پائیک پش اپ",      cat:"Shoulders", muscles:"Shoulders, Triceps",         sets:3, reps:"12",    rest:60, cal:8,  emoji:"🔼", desc:"Haath aur pair zameen par, body V shape mein, push-up karo.", steps:["V shape banana","Haath shoulder width","Sir ko zameen ki taraf le jao","Push karo"], tip:"Handstand push-up ki preparation"},
    {id:14, name:"Burpee",               urdu:"برپی",             cat:"Cardio",    muscles:"Full Body",                  sets:3, reps:"10",    rest:90, cal:15, emoji:"💥", desc:"Squat, push-up, jump — sab ek movement mein.", steps:["Seedhe khade ho","Neeche jhuko aur haath zameen par","Push-up karo","Jump karo haath upar"], tip:"Sabse effective fat burning exercise"},
    {id:15, name:"Reverse Lunges",       urdu:"ریورس لنجز",       cat:"Legs",      muscles:"Quads, Glutes, Balance",     sets:3, reps:"12/side",rest:60, cal:9,  emoji:"🦵", desc:"Ek pair peeche le jao aur ghutna zameen ke qareeb karo.", steps:["Seedhe khade ho","Ek pair peeche le jao","Ghutna zameen ke qareeb","Wapas khade ho"], tip:"Forward lunges se zyada safe"},
    {id:16, name:"Mountain Climber",     urdu:"ماؤنٹین کلائمبر",  cat:"Cardio",    muscles:"Core, Shoulders, Hip Flexors",sets:3,reps:"30s",   rest:45, cal:12, emoji:"🧗", desc:"Push-up position mein ghutne ek ek baar chest ki taraf lao fast.", steps:["Push-up position","Ek ghutna chest ki taraf","Wapas","Doosra ghutna — fast!"], tip:"Core tight rakho"},
    {id:17, name:"Diamond Push-Up",      urdu:"ڈائمنڈ پش اپ",    cat:"Arms",      muscles:"Triceps, Inner Chest",       sets:3, reps:"10",    rest:60, cal:9,  emoji:"💎", desc:"Haath diamond shape mein rakh kar push-up karo.", steps:["Haath paas paas","Diamond shape banana","Push-up karo","Elbow tight rakho"], tip:"Triceps ke liye best"},
    {id:18, name:"Plank to Downdog",     urdu:"پلینک ٹو ڈاؤن ڈاگ",cat:"Core",     muscles:"Core, Shoulders, Hamstrings",sets:3, reps:"12",    rest:45, cal:7,  emoji:"🐕", desc:"Plank se V shape mein aao phir wapas.", steps:["Plank position","Hips upar uthao V shape","2 second rok'o","Wapas plank"], tip:"Flexibility bhi badhata hai"},
    {id:19, name:"Bulgarian Split Squat",urdu:"بلغاریائی اسکواٹ", cat:"Legs",      muscles:"Quads, Glutes",              sets:3, reps:"10/side",rest:75, cal:11, emoji:"🪑", desc:"Ek pair peeche kursi par rakho, squat karo.", steps:["Ek pair kursi par","Dono haath kamar par","Neeche jao","Wapas upar"], tip:"Hardest leg exercise — shuru mein slow karo"},
    {id:20, name:"Russian Twist",        urdu:"رشین ٹوئسٹ",      cat:"Core",      muscles:"Obliques, Core",             sets:3, reps:"20",    rest:45, cal:6,  emoji:"🌀", desc:"Baith kar haath ko side to side le jao.", steps:["Thoda peeche jhuk kar baitho","Pair utha'o","Haath left right ghuma'o","Fast speed rakho"], tip:"Water bottle pakad kar weight add karo"},
  ],
  expert:[
    {id:21, name:"Archer Push-Up",       urdu:"آرچر پش اپ",       cat:"Chest",     muscles:"Chest, Triceps, Serratus",  sets:4, reps:"8/side", rest:90, cal:14, emoji:"🏹", desc:"Push-up karte waqt ek haath straight rakho aur doosre par jhuko.", steps:["Haath wide rakho","Ek taraf jhuko","Doosra haath straight","Side alternate karo"], tip:"One-arm push-up ki preparation"},
    {id:22, name:"Pistol Squat",         urdu:"پسٹل اسکواٹ",      cat:"Legs",      muscles:"Quads, Glutes, Balance",    sets:3, reps:"6/side", rest:90, cal:12, emoji:"🔫", desc:"Ek pair utha kar doosre par poora squat karo.", steps:["Ek pair aage utha'o","Neeche tak jao","Haath balance ke liye","Slowly wapas aao"], tip:"Duniya ki hardest bodyweight exercise"},
    {id:23, name:"Handstand Push-Up",    urdu:"ہینڈ اسٹینڈ پش اپ",cat:"Shoulders", muscles:"Shoulders, Triceps, Core",  sets:3, reps:"6",     rest:120,cal:16, emoji:"🙃", desc:"Deewar ke saath ulta khade ho aur push-up karo.", steps:["Deewar ke saath haath rakho","Pair upar le jao","Slowly sir zameen ki taraf","Push karo"], tip:"Wall se shuru karo — safety first"},
    {id:24, name:"Explosive Burpee",     urdu:"دھماکہ دار برپی",  cat:"Cardio",    muscles:"Full Body, Power",          sets:4, reps:"10",    rest:90, cal:20, emoji:"💣", desc:"Normal burpee mein clap push-up aur high jump add karo.", steps:["Normal burpee","Push-up mein haath zameen se uthao","Maximum height jump","Haath upar clap"], tip:"Maximum effort — 100% power dena hai"},
    {id:25, name:"L-Sit Hold",           urdu:"ایل سٹ ہولڈ",      cat:"Core",      muscles:"Core, Hip Flexors, Triceps",sets:3, reps:"20s",   rest:60, cal:8,  emoji:"🤸", desc:"Haath zameen par rakh kar pair seedhe aage utha kar rok'o.", steps:["Haath kamar ke saath zameen par","Pair seedhe aage","Body utha'o","Rok'o!"], tip:"Gymnasts ki exercise — extreme core strength"},
    {id:26, name:"Single Leg Deadlift",  urdu:"سنگل لیگ ڈیڈلفٹ", cat:"Back",      muscles:"Hamstrings, Glutes, Balance",sets:3, reps:"10/side",rest:60, cal:10, emoji:"⚖️", desc:"Ek pair par khare ho kar aage jhuko aur doosra pair peeche uthao.", steps:["Ek pair par kharo","Dheere aage jhuko","Doosra pair peeche seedha","Wapas upar"], tip:"Balance aur hamstring dono ke liye"},
    {id:27, name:"Plyometric Push-Up",   urdu:"پلائیومیٹرک پش اپ",cat:"Chest",    muscles:"Chest, Triceps, Power",     sets:4, reps:"8",     rest:90, cal:14, emoji:"💥", desc:"Push-up karo aur itne zor se push karo ke haath zameen se uthein.", steps:["Normal push-up position","Tezi se push karo","Haath zameen se uthao","Soft landing"], tip:"Explosive power build karta hai"},
    {id:28, name:"Dragon Flag",          urdu:"ڈریگن فلیگ",       cat:"Core",      muscles:"Entire Core, Lats",         sets:3, reps:"6",     rest:90, cal:12, emoji:"🐉", desc:"Bench par haath rakh kar body ko seedha upar rakho sirf shoulders par.", steps:["Bench ya sofa pakdo","Body straight line","Slowly neeche lao","Zameen se pehle rok'o"], tip:"Bruce Lee ki favorite exercise"},
    {id:29, name:"Nordic Curl",          urdu:"نورڈک کرل",        cat:"Legs",      muscles:"Hamstrings (Eccentric)",    sets:3, reps:"6",     rest:90, cal:10, emoji:"🏔️", desc:"Paon rok kar body ko slowly aage girne do, haath se roko.", steps:["Ghutne zameen par","Paon koi rok'e","Slowly aage giro","Haath se roko"], tip:"Hamstring injury se bacha'o"},
    {id:30, name:"One Arm Row",          urdu:"ون آرم رو",        cat:"Back",      muscles:"Lats, Biceps, Rear Delt",   sets:3, reps:"12/side",rest:60, cal:9,  emoji:"🎒", desc:"Kursi par ek haath rakh kar doosre haath se heavy object utha'o.", steps:["Kursi par ek haath","Pair opposite wala aage","Object neeche sarhkao","Elbow upar kheencho"], tip:"Heavy backpack ya paani ki bori use karo"},
  ],
};

const WEEKLY_PLAN = {
  beginner:[
    {day:"Mon", focus:"Full Body",  exercises:[1,4,2,5,3],  rest:false},
    {day:"Tue", focus:"Rest",       exercises:[],            rest:true },
    {day:"Wed", focus:"Upper Body", exercises:[1,6,9,8,3],  rest:false},
    {day:"Thu", focus:"Rest",       exercises:[],            rest:true },
    {day:"Fri", focus:"Lower Body", exercises:[2,5,7,10,3], rest:false},
    {day:"Sat", focus:"Cardio",     exercises:[4,3,10,5,2], rest:false},
    {day:"Sun", focus:"Rest",       exercises:[],            rest:true },
  ],
  intermediate:[
    {day:"Mon", focus:"Chest + Triceps",exercises:[11,17,13,16], rest:false},
    {day:"Tue", focus:"Legs",           exercises:[12,15,19,18], rest:false},
    {day:"Wed", focus:"Rest",           exercises:[],            rest:true },
    {day:"Thu", focus:"Back + Biceps",  exercises:[18,20,16,14], rest:false},
    {day:"Fri", focus:"Shoulders+Core", exercises:[13,18,20,16], rest:false},
    {day:"Sat", focus:"HIIT",           exercises:[14,12,16,11], rest:false},
    {day:"Sun", focus:"Rest",           exercises:[],            rest:true },
  ],
  expert:[
    {day:"Mon", focus:"Chest Power",   exercises:[21,27,23,25], rest:false},
    {day:"Tue", focus:"Legs Power",    exercises:[22,29,26,25], rest:false},
    {day:"Wed", focus:"Core + Back",   exercises:[28,25,26,30], rest:false},
    {day:"Thu", focus:"Active Rest",   exercises:[],            rest:true },
    {day:"Fri", focus:"Full Power",    exercises:[21,22,24,28], rest:false},
    {day:"Sat", focus:"Endurance",     exercises:[24,27,25,22], rest:false},
    {day:"Sun", focus:"Rest",          exercises:[],            rest:true },
  ],
};

// BMI helpers
const bmiCat = (b) =>
  b < 18.5 ? {label:"Underweight",color:"#60a5fa",urdu:"کم وزن"}
  : b < 25  ? {label:"Normal",    color:"#22c55e",urdu:"نارمل"}
  : b < 30  ? {label:"Overweight",color:"#f97316",urdu:"زیادہ وزن"}
  :            {label:"Obese",    color:"#ef4444",urdu:"موٹاپا"};

// ═══════════════════════════════════════════════════════════════
// FIXED useTimer hook  (removed 'seconds' from dependency array)
// ═══════════════════════════════════════════════════════════════
function useTimer(init, onComplete) {
  const [secs, setSecs] = useState(init);
  const [running, setRunning] = useState(false);
  const ref = useRef(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // FIX: only [running] as dependency — no more interval flicker
  useEffect(() => {
    if (!running) { clearInterval(ref.current); return; }
    ref.current = setInterval(() => {
      setSecs(s => {
        if (s <= 1) {
          clearInterval(ref.current);
          setRunning(false);
          setTimeout(() => onCompleteRef.current?.(), 0);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(ref.current);
  }, [running]);

  const start  = useCallback(() => setRunning(true),  []);
  const pause  = useCallback(() => setRunning(false), []);
  const reset  = useCallback((n) => { clearInterval(ref.current); setRunning(false); setSecs(n ?? init); }, [init]);
  return { secs, running, start, pause, reset };
}

// ═══════════════════════════════════════════════════════════════
// REST TIMER — auto-starts, auto-advances, level-colored
// ═══════════════════════════════════════════════════════════════
function RestTimer({ seconds: initSec, color, onDone }) {
  const { secs, running, start, pause, reset } = useTimer(initSec, onDone);

  // FIX: auto-start when mounted
  useEffect(() => { start(); }, []);

  const pct    = initSec > 0 ? (secs / initSec) * 100 : 0;
  const circ   = 2 * Math.PI * 44;
  const offset = circ * (1 - pct / 100);

  return (
    <div style={{...S.restBox, borderColor: color + "44"}}>
      <p style={{...S.restLabel, color}}>⏱ AARAAM KARO</p>
      <div style={S.restCircle}>
        <svg viewBox="0 0 100 100" width={110} height={110} style={{transform:"rotate(-90deg)"}}>
          <circle cx="50" cy="50" r="44" fill="none" stroke="#1c1c2e" strokeWidth="8"/>
          <circle cx="50" cy="50" r="44" fill="none" stroke={color} strokeWidth="8"
            strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
            style={{transition:"stroke-dashoffset .95s linear"}}/>
        </svg>
        <div style={S.restInner}>
          <span style={{...S.restNum, color}}>{secs}</span>
          <span style={S.restSec}>sec</span>
        </div>
      </div>
      <div style={S.restBtnRow}>
        <button onClick={running ? pause : start}
          style={{...S.rBtn, background: running ? "#374151" : color}}>
          {running ? "⏸ Pause" : "▶ Resume"}
        </button>
        <button onClick={() => reset(initSec)}
          style={{...S.rBtn, background:"#1f2937"}}>↺ Reset</button>
        <button onClick={onDone}
          style={{...S.rBtn, background:"#22c55e"}}>✓ Skip</button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// BMI CALCULATOR
// ═══════════════════════════════════════════════════════════════
function BMIScreen({ onBack }) {
  const [h, setH] = useState("");
  const [w, setW] = useState("");
  const bmi = h && w ? (parseFloat(w) / Math.pow(parseFloat(h) / 100, 2)).toFixed(1) : null;
  const cat = bmi ? bmiCat(parseFloat(bmi)) : null;

  return (
    <div style={S.screen}>
      <button onClick={onBack} style={S.backBtn}>← Wapas</button>
      <div style={{textAlign:"center",padding:"20px 0 28px"}}>
        <div style={{fontSize:48,marginBottom:8}}>⚖️</div>
        <h2 style={S.screenTitle}>BMI Calculator</h2>
        <p style={{color:"#555",fontSize:12}}>Apna Body Mass Index check karo</p>
      </div>
      <div style={S.bmiForm}>
        <label style={S.bmiLabel}>📏 Qad (cm)</label>
        <input style={S.bmiInput} type="number" placeholder="e.g. 170"
          value={h} onChange={e=>setH(e.target.value)}/>
        <label style={S.bmiLabel}>⚖️ Wazan (kg)</label>
        <input style={S.bmiInput} type="number" placeholder="e.g. 70"
          value={w} onChange={e=>setW(e.target.value)}/>
      </div>
      {bmi && cat && (
        <div style={{...S.bmiResult, borderColor: cat.color+"55", background: cat.color+"0f", animation:"up .3s ease"}}>
          <div style={{...S.bmiNum, color: cat.color}}>{bmi}</div>
          <div style={{...S.bmiCat, color: cat.color}}>{cat.label} — {cat.urdu}</div>
          <div style={S.bmiScale}>
            {[["<18.5","Underweight","#60a5fa"],["18.5–24.9","Normal","#22c55e"],["25–29.9","Overweight","#f97316"],["30+","Obese","#ef4444"]].map(([r,l,c])=>(
              <div key={l} style={{...S.bmiScaleItem, borderColor: c+"44", background: cat.label===l ? c+"22" : "transparent"}}>
                <span style={{color:c,fontSize:10,fontWeight:800}}>{r}</span>
                <span style={{color:"#555",fontSize:10}}>{l}</span>
              </div>
            ))}
          </div>
          <p style={S.bmiTip}>
            {cat.label==="Normal" ? "✅ Masha Allah! Aapka wazan bilkul theek hai. Exercise jaari rakho."
            : cat.label==="Underweight" ? "💙 Thoda weight gain karo. Protein zyada khao aur strength training karo."
            : cat.label==="Overweight" ? "🟠 Cardio aur diet improve karo. Intermediate level try karo."
            : "🔴 Doctor se consult karo. Beginner level se shuru karo — rozan karo."}
          </p>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// WEEKLY PLAN
// ═══════════════════════════════════════════════════════════════
function PlanScreen({ level, onBack }) {
  const lv = LEVELS.find(l=>l.id===level);
  const plan = WEEKLY_PLAN[level];
  const allEx = EXERCISES[level];
  const today = new Date().getDay(); // 0=Sun...6=Sat
  const dayMap = {Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6,Sun:0};

  return (
    <div style={S.screen}>
      <button onClick={onBack} style={S.backBtn}>← Wapas</button>
      <div style={{textAlign:"center",padding:"16px 0 24px"}}>
        <span style={{fontSize:44}}>{lv.icon}</span>
        <h2 style={{...S.screenTitle,color:lv.color}}>{lv.label} Weekly Plan</h2>
        <p style={{color:"#555",fontSize:12}}>7 din ka complete schedule</p>
      </div>
      <div style={S.planGrid}>
        {plan.map((d,i)=>{
          const isToday = dayMap[d.day] === today;
          const exList  = d.exercises.map(id=>allEx.find(e=>e.id===id)).filter(Boolean);
          return (
            <div key={d.day} style={{
              ...S.planCard,
              borderColor: isToday ? lv.color : d.rest ? "#1f1f1f" : "#1a1a2a",
              background: isToday ? lv.color+"0f" : "#0d0f13"
            }}>
              <div style={S.planTop}>
                <div style={{...S.planDay, color: isToday ? lv.color : "#fff"}}>
                  {d.day} {isToday && <span style={{fontSize:10,color:lv.color}}> ← Aaj</span>}
                </div>
                <div style={{...S.planFocus, color: d.rest?"#444":lv.color}}>{d.focus}</div>
              </div>
              {d.rest
                ? <p style={{color:"#333",fontSize:11,marginTop:4}}>🛌 Rest day — body recover karta hai</p>
                : <div style={S.planExList}>
                    {exList.map(ex=>(
                      <span key={ex.id} style={{...S.planExTag, borderColor:lv.color+"33", color:"#666"}}>
                        {ex.emoji} {ex.name}
                      </span>
                    ))}
                  </div>
              }
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// EXERCISE DETAIL — with set tracker + rest timer
// ═══════════════════════════════════════════════════════════════
function ExerciseDetail({ ex, level, onBack, onComplete }) {
  const lv = LEVELS.find(l=>l.id===level);
  const [phase, setPhase]   = useState("exercise"); // exercise | rest
  const [curSet, setCurSet] = useState(1);
  const [done,   setDone]   = useState(false);

  const completeSet = () => {
    if (curSet < ex.sets) {
      setPhase("rest");          // go to rest timer
    } else {
      setDone(true);             // all sets done
      onComplete?.(ex.cal * ex.sets);
    }
  };

  const afterRest = () => {
    setPhase("exercise");
    setCurSet(s => s + 1);
  };

  if (done) return (
    <div style={{...S.screen, textAlign:"center", paddingTop:60}}>
      <div style={{fontSize:64,marginBottom:12,animation:"pop .4s ease"}}>🏆</div>
      <h2 style={{color:lv.color,fontSize:26,fontWeight:900,marginBottom:6}}>Shandaar!</h2>
      <p style={{color:"#888",marginBottom:4}}>{ex.name} complete hua!</p>
      <p style={{color:lv.color,fontSize:14,marginBottom:24}}>+{ex.cal * ex.sets} kcal jala diye 🔥</p>
      <button onClick={onBack}
        style={{...S.actionBtn, background:`linear-gradient(135deg,${lv.color},${lv.dark})`}}>
        ← Aur Exercises Dekho
      </button>
    </div>
  );

  return (
    <div style={S.screen}>
      <button onClick={onBack} style={S.backBtn}>← Wapas</button>
      <div style={{textAlign:"center",padding:"20px 0 12px"}}>
        <span style={{fontSize:52}}>{ex.emoji}</span>
        <h2 style={{color:"#fff",fontSize:24,fontWeight:900,margin:"8px 0 2px"}}>{ex.name}</h2>
        <p style={{color:lv.color,fontSize:13}}>{ex.urdu} · {ex.muscles}</p>
      </div>

      {/* Set progress dots */}
      <div style={S.setDots}>
        {Array.from({length:ex.sets}).map((_,i)=>(
          <div key={i} style={{
            ...S.dot,
            background: i < curSet-1 ? lv.color : i===curSet-1 ? lv.color+"88" : "#1f2937",
            transform:  i===curSet-1 ? "scale(1.3)" : "scale(1)",
          }}/>
        ))}
        <span style={{color:"#666",fontSize:11,marginLeft:8}}>Set {curSet}/{ex.sets}</span>
      </div>

      {phase === "rest" ? (
        <RestTimer seconds={ex.rest} color={lv.color} onDone={afterRest}/>
      ) : (
        <>
          <div style={S.descBox}>
            <p style={{color:"#ccc",fontSize:13,lineHeight:1.8}}>{ex.desc}</p>
          </div>
          <div style={S.stepsBox}>
            <p style={{color:lv.color,fontSize:11,fontWeight:700,letterSpacing:".1em",marginBottom:10}}>TARIKA:</p>
            {ex.steps.map((step,i)=>(
              <div key={i} style={S.stepRow}>
                <span style={{...S.stepNum,background:lv.color}}>{i+1}</span>
                <span style={{color:"#ccc",fontSize:13,lineHeight:1.5}}>{step}</span>
              </div>
            ))}
          </div>
          <div style={{...S.tipRow, borderColor:lv.color+"44", background:lv.color+"10"}}>
            <span style={{fontSize:16}}>💡</span>
            <p style={{color:lv.color,fontSize:12,margin:0}}>{ex.tip}</p>
          </div>
          <div style={S.repsBar}>
            <div>
              <span style={{color:lv.color,fontSize:38,fontWeight:900}}>{ex.reps}</span>
              <span style={{color:"#555",fontSize:14}}> reps</span>
            </div>
            <div style={{textAlign:"right"}}>
              <p style={{color:"#888",fontSize:12,margin:0}}>Set {curSet} / {ex.sets}</p>
              <p style={{color:"#444",fontSize:11,margin:0}}>{ex.rest}s rest baad</p>
              <p style={{color:"#ef4444",fontSize:11,margin:0}}>~{ex.cal} kcal</p>
            </div>
          </div>
          <button onClick={completeSet}
            style={{...S.actionBtn,background:`linear-gradient(135deg,${lv.color},${lv.dark})`}}>
            {curSet < ex.sets ? `✓ Set ${curSet} Done! →` : "🏆 Last Set — Khatam Karo!"}
          </button>
        </>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// EXERCISE CARD
// ═══════════════════════════════════════════════════════════════
function ExerciseCard({ ex, level, onStart }) {
  const lv = LEVELS.find(l=>l.id===level);
  return (
    <div style={{...S.exCard, borderColor:lv.color+"33"}} onClick={()=>onStart(ex)}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
        <span style={{fontSize:30}}>{ex.emoji}</span>
        <span style={{...S.catBadge, background:lv.color+"1a", color:lv.color}}>{ex.cat}</span>
      </div>
      <h3 style={S.exName}>{ex.name}</h3>
      <p style={{color:"#555",fontSize:11,marginBottom:4}}>{ex.urdu}</p>
      <p style={{color:"#444",fontSize:11,marginBottom:10}}>{ex.muscles}</p>
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:12}}>
        {[[ex.sets,"Sets"],[ex.reps,"Reps"],[ex.rest+"s","Rest"],["~"+ex.cal,"kcal"]].map(([v,l])=>(
          <span key={l} style={S.statChip}>
            <b style={{color:l==="kcal"?"#ef4444":lv.color}}>{v}</b> <span style={{color:"#444"}}>{l}</span>
          </span>
        ))}
      </div>
      <button style={{...S.startExBtn, background:`linear-gradient(135deg,${lv.color},${lv.dark})`}}>
        Start Exercise →
      </button>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════
export default function App() {
  const [screen, setScreen] = useState("home");   // home | exercises | detail | bmi | plan
  const [level,  setLevel]  = useState(null);
  const [cat,    setCat]    = useState("All");
  const [activeEx, setActiveEx] = useState(null);
  const [search,   setSearch]   = useState("");
  // Progress tracking (in-memory, no localStorage)
  const [totalCal,  setTotalCal]  = useState(0);
  const [totalSess, setTotalSess] = useState(0);

  const lv = level ? LEVELS.find(l=>l.id===level) : null;

  const filtered = level
    ? EXERCISES[level].filter(ex=>
        (cat==="All" || ex.cat===cat) &&
        (!search || ex.name.toLowerCase().includes(search.toLowerCase()) || ex.urdu.includes(search))
      )
    : [];

  const handleExComplete = (cal) => {
    setTotalCal(c => c + cal);
    setTotalSess(s => s + 1);
  };

  // ── DETAIL ──
  if (screen==="detail" && activeEx) return (
    <div style={S.page}>
      <Glow color={lv.color}/>
      <ExerciseDetail ex={activeEx} level={level}
        onBack={()=>setScreen("exercises")}
        onComplete={handleExComplete}/>
      <Css/>
    </div>
  );

  // ── BMI ──
  if (screen==="bmi") return (
    <div style={S.page}>
      <Glow color="#60a5fa"/>
      <BMIScreen onBack={()=>setScreen("home")}/>
      <Css/>
    </div>
  );

  // ── PLAN ──
  if (screen==="plan" && level) return (
    <div style={S.page}>
      <Glow color={lv.color}/>
      <PlanScreen level={level} onBack={()=>setScreen("exercises")}/>
      <Css/>
    </div>
  );

  // ── EXERCISES ──
  if (screen==="exercises") return (
    <div style={S.page}>
      <Glow color={lv.color}/>
      {/* Header */}
      <div style={{...S.exHeader, background:`linear-gradient(160deg,${lv.dark}44,transparent)`}}>
        <button onClick={()=>{setScreen("home");setLevel(null);setCat("All");setSearch("");}}
          style={S.backBtn}>← Back</button>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",margin:"10px 0 6px"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <span style={{fontSize:26}}>{lv.icon}</span>
            <div>
              <h2 style={{color:"#fff",fontSize:18,fontWeight:900,margin:0}}>{lv.label} Level</h2>
              <p style={{color:lv.color,fontSize:11,margin:0}}>{EXERCISES[level].length} exercises • Home workout</p>
            </div>
          </div>
          <button onClick={()=>setScreen("plan")}
            style={{...S.planBtn, borderColor:lv.color+"55",color:lv.color}}>
            📅 Plan
          </button>
        </div>
        <div style={S.searchBox}>
          <span style={{fontSize:13,color:"#555"}}>🔍</span>
          <input style={S.searchInp} placeholder="Exercise search karo..."
            value={search} onChange={e=>setSearch(e.target.value)}/>
          {search && <button onClick={()=>setSearch("")} style={S.clearBtn}>✕</button>}
        </div>
        <div style={S.catScroll}>
          {CATEGORIES.map(c=>(
            <button key={c} onClick={()=>setCat(c)}
              style={{...S.catBtn, ...(cat===c ? {background:lv.color,color:"#000",border:`1px solid ${lv.color}`} : {})}}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={S.exGrid}>
        {filtered.length===0
          ? <div style={S.empty}>😕 Koi exercise nahi mili</div>
          : filtered.map(ex=>(
            <ExerciseCard key={ex.id} ex={ex} level={level}
              onStart={ex=>{setActiveEx(ex);setScreen("detail");}}/>
          ))
        }
      </div>
      <Css/>
    </div>
  );

  // ── HOME ──
  return (
    <div style={S.page}>
      <Glow color="#22c55e"/>
      <div style={{position:"fixed",bottom:-200,right:-100,width:400,height:400,borderRadius:"50%",
        background:"radial-gradient(circle,#a855f712 0%,transparent 70%)",pointerEvents:"none"}}/>

      {/* Hero */}
      <div style={S.hero}>
        <div style={S.heroBadge}>💪 HOME WORKOUT APP</div>
        <h1 style={S.heroTitle}>
          <span style={S.heroAccent}>FitHome</span><br/>
          <span style={{color:"#fff",fontStyle:"normal",fontSize:22}}>Ghar Pe, Koi Excuse Nahi</span>
        </h1>
        <p style={{color:"#444",fontSize:12,letterSpacing:".04em",lineHeight:1.7}}>
          Equipment nahi chahiye • Gym membership nahi • Bas zimawari chahiye
        </p>
      </div>

      {/* Live Stats */}
      <div style={S.statsRow}>
        {[["30+","Exercises"],["3","Levels"],["0","Equipment"],[totalSess||"0","Sessions Done"]].map(([v,l])=>(
          <div key={l} style={S.statBox}>
            <span style={{...S.statVal,color:totalSess>0&&l==="Sessions Done"?"#22c55e":"#fff"}}>{v}</span>
            <span style={S.statLbl}>{l}</span>
          </div>
        ))}
      </div>
      {totalCal > 0 && (
        <div style={S.calBanner}>
          🔥 Is session mein <b style={{color:"#f97316"}}>{totalCal} kcal</b> jala diye! Zabardast!
        </div>
      )}

      {/* Level Cards */}
      <div style={S.levelSection}>
        <p style={S.sectionLabel}>APNA LEVEL CHUNIYE</p>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {LEVELS.map((lv,i)=>(
            <button key={lv.id} onClick={()=>{setLevel(lv.id);setScreen("exercises");}}
              style={{...S.levelCard, borderColor:lv.color+"55", animationDelay:`${i*.1}s`}}>
              <div style={{position:"absolute",inset:0,borderRadius:18,
                background:`radial-gradient(circle at top right,${lv.color}18,transparent 70%)`,
                pointerEvents:"none"}}/>
              <span style={{fontSize:32,display:"block",marginBottom:6}}>{lv.icon}</span>
              <h3 style={{color:"#fff",fontSize:17,fontWeight:900,margin:"0 0 2px"}}>{lv.label}</h3>
              <p style={{color:lv.color,fontSize:11,fontWeight:700,letterSpacing:".06em",margin:"0 0 6px"}}>{lv.urdu}</p>
              <p style={{color:"#555",fontSize:11,margin:"0 0 10px",lineHeight:1.5}}>
                {lv.id==="beginner"?"Pehli baar workout? Yahaan se shuru karo!":
                 lv.id==="intermediate"?"6+ months? Level up karo!":
                 "Advanced athlete? Sab se mushkil!"}
              </p>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:11}}>
                <span style={{color:"#333"}}>{EXERCISES[lv.id].length} exercises</span>
                <span style={{color:lv.color,fontWeight:700}}>Start →</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* BMI Button */}
      <div style={{padding:"20px 20px 0"}}>
        <button onClick={()=>setScreen("bmi")} style={S.bmiBtn}>
          ⚖️ BMI Calculator — Apna wazan check karo
        </button>
      </div>

      <div style={S.tipBanner}>
        <span style={{fontSize:18}}>📅</span>
        <div>
          <p style={{color:"#fff",fontSize:13,fontWeight:700,margin:"0 0 2px"}}>Haftey ka schedule</p>
          <p style={{color:"#555",fontSize:11,margin:0}}>
            Beginner: 3x • Intermediate: 4-5x • Expert: 5-6x hafta
          </p>
        </div>
      </div>

      <p style={{textAlign:"center",color:"#1e1e1e",fontSize:10,padding:"24px 0 8px",letterSpacing:".05em"}}>
        FitHome v2.0 • No equipment • Train anywhere
      </p>
      <Css/>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════
function Glow({ color }) {
  return <div style={{position:"fixed",top:-200,left:-100,width:400,height:400,borderRadius:"50%",
    background:`radial-gradient(circle,${color}12 0%,transparent 70%)`,pointerEvents:"none",zIndex:0}}/>;
}
function Css() {
  return <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,400;0,600;0,700;0,900;1,900&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;}
    ::-webkit-scrollbar{width:4px;height:4px}
    ::-webkit-scrollbar-track{background:#111}
    ::-webkit-scrollbar-thumb{background:#2a2a2a;border-radius:2px}
    @keyframes up{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
    @keyframes pop{0%{transform:scale(.7);opacity:0}100%{transform:scale(1);opacity:1}}
    input::placeholder{color:#333}
    button{transition:all .15s;cursor:pointer;}
    button:hover:not(:disabled){filter:brightness(1.12);transform:translateY(-1px);}
    button:active{transform:scale(.97);}
  `}</style>;
}

// ═══════════════════════════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════════════════════════
const S = {
  page:{minHeight:"100vh",background:"#070809",fontFamily:"'Barlow',sans-serif",
    color:"#fff",overflowX:"hidden",position:"relative",paddingBottom:40},
  screen:{maxWidth:480,margin:"0 auto",padding:"16px 20px 40px",position:"relative",zIndex:1,animation:"up .35s ease"},

  hero:{padding:"36px 20px 20px",textAlign:"center"},
  heroBadge:{display:"inline-block",background:"#0e2010",border:"1px solid #22c55e33",
    color:"#22c55e",fontSize:10,fontWeight:700,letterSpacing:".15em",
    padding:"5px 14px",borderRadius:20,marginBottom:14},
  heroTitle:{fontSize:40,fontWeight:900,lineHeight:1.05,marginBottom:10,fontStyle:"italic"},
  heroAccent:{background:"linear-gradient(135deg,#22c55e,#86efac)",
    WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"},

  statsRow:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:1,
    margin:"0 20px 16px",background:"#0e0e0e",borderRadius:14,overflow:"hidden",border:"1px solid #111"},
  statBox:{background:"#0a0a0a",padding:"12px 6px",textAlign:"center"},
  statVal:{display:"block",color:"#fff",fontSize:18,fontWeight:900},
  statLbl:{display:"block",color:"#333",fontSize:9,fontWeight:600,marginTop:2,letterSpacing:".06em"},

  calBanner:{margin:"0 20px 12px",background:"rgba(249,115,22,.08)",border:"1px solid rgba(249,115,22,.2)",
    borderRadius:12,padding:"10px 16px",color:"#ccc",fontSize:12,textAlign:"center"},

  levelSection:{padding:"0 20px"},
  sectionLabel:{color:"#2a2a2a",fontSize:10,fontWeight:700,letterSpacing:".14em",marginBottom:12},
  levelCard:{background:"#0e1015",border:"1px solid",borderRadius:18,padding:"18px 16px",
    cursor:"pointer",textAlign:"left",position:"relative",overflow:"hidden",
    animation:"up .4s ease both",width:"100%",fontFamily:"inherit"},

  bmiBtn:{width:"100%",background:"rgba(96,165,250,.08)",border:"1px solid rgba(96,165,250,.2)",
    color:"#60a5fa",fontSize:13,fontWeight:700,padding:"14px",borderRadius:14,fontFamily:"inherit"},
  tipBanner:{display:"flex",alignItems:"center",gap:14,margin:"14px 20px 0",
    background:"#0d0f13",border:"1px solid #1a1a2a",borderRadius:14,padding:"13px 16px"},

  exHeader:{padding:"16px 20px 0",position:"sticky",top:0,zIndex:10,
    background:"#070809",backdropFilter:"blur(12px)"},
  planBtn:{background:"transparent",border:"1px solid",fontSize:11,fontWeight:700,
    padding:"6px 12px",borderRadius:8,fontFamily:"inherit"},
  searchBox:{display:"flex",alignItems:"center",gap:8,background:"#111",border:"1px solid #1e1e1e",
    borderRadius:10,padding:"4px 12px",margin:"12px 0 8px"},
  searchInp:{flex:1,background:"none",border:"none",outline:"none",
    color:"#ccc",fontSize:13,padding:"7px 0",fontFamily:"inherit"},
  clearBtn:{background:"none",border:"none",color:"#444",cursor:"pointer",fontSize:12},
  catScroll:{display:"flex",gap:6,overflowX:"auto",paddingBottom:10,scrollbarWidth:"none"},
  catBtn:{background:"#111",border:"1px solid #1e1e1e",color:"#555",
    fontSize:11,fontWeight:700,padding:"5px 13px",borderRadius:20,
    cursor:"pointer",whiteSpace:"nowrap",fontFamily:"inherit"},

  exGrid:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",
    gap:14,padding:"12px 20px"},
  exCard:{background:"#0d0f13",border:"1px solid",borderRadius:18,padding:"18px",
    cursor:"pointer",transition:"transform .2s,border-color .2s",animation:"up .3s ease"},
  catBadge:{fontSize:10,fontWeight:800,padding:"3px 10px",borderRadius:20,letterSpacing:".06em"},
  exName:{color:"#fff",fontSize:16,fontWeight:900,margin:"0 0 2px"},
  statChip:{background:"#111",border:"1px solid #1e1e1e",borderRadius:8,
    padding:"3px 9px",fontSize:11},
  startExBtn:{width:"100%",border:"none",borderRadius:10,color:"#000",
    fontSize:12,fontWeight:900,padding:"10px",cursor:"pointer",fontFamily:"inherit"},
  empty:{color:"#333",textAlign:"center",padding:"40px",fontSize:15,gridColumn:"1/-1"},

  backBtn:{background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.08)",
    color:"#666",fontSize:12,padding:"7px 14px",borderRadius:8,cursor:"pointer",fontFamily:"inherit",
    display:"inline-block",marginBottom:4},
  screenTitle:{color:"#fff",fontSize:24,fontWeight:900,marginBottom:4},

  setDots:{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:18},
  dot:{width:13,height:13,borderRadius:"50%",transition:"all .3s"},

  descBox:{background:"#111",borderRadius:12,padding:"14px 16px",marginBottom:12},
  stepsBox:{background:"#0d0f13",border:"1px solid #1a1a2a",borderRadius:12,padding:"14px 16px",marginBottom:12},
  stepRow:{display:"flex",alignItems:"flex-start",gap:10,marginBottom:10},
  stepNum:{display:"inline-flex",alignItems:"center",justifyContent:"center",
    width:22,height:22,borderRadius:"50%",color:"#000",fontSize:11,fontWeight:900,flexShrink:0,marginTop:1},
  tipRow:{display:"flex",alignItems:"center",gap:10,borderRadius:10,
    border:"1px solid",padding:"10px 14px",marginBottom:14},
  repsBar:{display:"flex",alignItems:"center",justifyContent:"space-between",
    background:"#111",borderRadius:14,padding:"14px 18px",marginBottom:14},
  actionBtn:{width:"100%",border:"none",borderRadius:14,color:"#000",
    fontSize:15,fontWeight:900,padding:"15px",cursor:"pointer",fontFamily:"inherit",letterSpacing:".02em"},

  restBox:{background:"#0d0f13",border:"1px solid",borderRadius:16,padding:"22px",
    textAlign:"center",marginBottom:16},
  restLabel:{fontSize:11,fontWeight:700,letterSpacing:".12em",marginBottom:10},
  restCircle:{position:"relative",display:"inline-flex",alignItems:"center",
    justifyContent:"center",marginBottom:12},
  restInner:{position:"absolute",display:"flex",flexDirection:"column",alignItems:"center"},
  restNum:{fontSize:26,fontWeight:900,lineHeight:1},
  restSec:{color:"#444",fontSize:10},
  restBtnRow:{display:"flex",gap:8,justifyContent:"center"},
  rBtn:{border:"none",borderRadius:8,color:"#fff",fontSize:12,fontWeight:700,
    padding:"8px 14px",cursor:"pointer",fontFamily:"inherit"},

  bmiForm:{background:"#0e1015",border:"1px solid #1a1a2a",borderRadius:16,padding:"20px",marginBottom:16},
  bmiLabel:{display:"block",color:"#555",fontSize:11,fontWeight:700,marginBottom:6,letterSpacing:".08em"},
  bmiInput:{width:"100%",background:"#111",border:"1px solid #1f1f1f",borderRadius:10,
    color:"#fff",fontSize:18,fontWeight:700,padding:"12px 14px",marginBottom:14,fontFamily:"inherit",outline:"none"},
  bmiResult:{borderRadius:16,padding:"20px",textAlign:"center"},
  bmiNum:{fontSize:52,fontWeight:900,lineHeight:1,marginBottom:4},
  bmiCat:{fontSize:16,fontWeight:800,marginBottom:14},
  bmiScale:{display:"flex",gap:6,justifyContent:"center",flexWrap:"wrap",marginBottom:12},
  bmiScaleItem:{border:"1px solid",borderRadius:8,padding:"5px 10px",
    display:"flex",flexDirection:"column",alignItems:"center",gap:2,minWidth:60},
  bmiTip:{color:"#888",fontSize:12,lineHeight:1.6,margin:0},

  planGrid:{display:"flex",flexDirection:"column",gap:10},
  planCard:{border:"1px solid",borderRadius:14,padding:"14px 16px"},
  planTop:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6},
  planDay:{fontSize:15,fontWeight:900},
  planFocus:{fontSize:11,fontWeight:700,letterSpacing:".06em"},
  planExList:{display:"flex",flexWrap:"wrap",gap:6,marginTop:6},
  planExTag:{fontSize:10,border:"1px solid",borderRadius:8,padding:"3px 9px"},
};
