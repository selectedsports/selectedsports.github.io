import{bP as c,cc as u,bA as $,af as p}from"./index-DLTA1yVl.js";function f(n,t){const r=(n==null?void 0:n.sport)==="football"||(n==null?void 0:n.game)==="football"?"⚽":"🏏",o=u(n),a=$(n==null?void 0:n.date),s=(n==null?void 0:n.time_slot)||"TBA",i=(n==null?void 0:n.ground)||"Match Ground";return`${r} *Selected Sports — Match Invite*
*${o}*
📅 ${a} • ⏰ ${s}
📍 ${i}

👉 Confirm your spot:
${t}`}function S(n,t){const r=`${t}/join/${n.invite_token||n.id}`;return f(n,r)}function _(n,t,r){const o=t.filter(e=>e.status==="confirmed"),a=r.reduce((e,l)=>e+Number(l.amount),0),s=o.length>0?Math.round(a/o.length):0,i=r.map(e=>`• ${e.label}: ₹${e.amount} / ${o.length} = ₹${Math.round(e.amount/(o.length||1))}`).join(`
`);return`💰 *Payment Request*
${u(n)} - ${p(n.date)}

${i}

*Your share: ₹${s}*

Pay: cricketclub@upi`}function I(n,t=[]){const r=t.filter(s=>s.status==="confirmed"),o=r.length>0?r.map((s,i)=>{var e;return`${i+1}. ${((e=s.players)==null?void 0:e.name)||"Player"}`}).join(`
`):"No one confirmed yet.",a=n.match_code||c(n);return`⏰ *Match Reminder - ${u(n)}*
🆔 *Match ID:* ${a}
📅 ${$(n.date)}
⏰ ${n.time_slot}
📍 ${n.ground}

✅ *Confirmed Squad (${r.length}):*
${o}

Match starts soon! Please be on time 🏏`}function P(n,t){const o=(n==null?void 0:n.type)==="internal"||!(n!=null&&n.our_team)?`${t}/join/${n.invite_token||n.id}`:`${t}/join/${n.invite_token||n.id}?team=a`;return f(n,o)}function g(n,t=[]){const r=t.filter(e=>e.status==="confirmed"),o=t.filter(e=>e.status==="waitlist"),a=r.length>0?r.map((e,l)=>{var d;return`${l+1}. ${((d=e.players)==null?void 0:d.name)||"Player"}`}).join(`
`):"",s=o.length>0?`

*Waiting List (${o.length}):*
${o.map((e,l)=>{var d;return`${l+1}. ${((d=e.players)==null?void 0:d.name)||"Player"}`}).join(`
`)}`:"",i=n.match_code||c(n);return`🔒 *Squad Full - ${u(n)}*
🆔 *Match ID:* ${i}
📅 ${$(n.date)}
⏰ ${n.time_slot}
📍 ${n.ground}

The squad is now full! ✅

*Confirmed Squad (${r.length}):*
${a}${s}

See you on the field 🏏`}function M(n){const t=n.booking_id||n.id||"CONFIRMED",r=n.turf_unit?` • *${n.turf_unit}*`:"",o=n.payment_option==="venue"||n.payment_method==="Pay at Venue",a=o?`💵 *Payment Mode:* Pay at Venue (Pay on Arrival)
`:`💳 *Payment Mode:* Prepaid Online (${n.payment_method||"UPI"})
`,s=Number(n.balance_due||0)>0?`⚠️ *Balance Due: ₹${Number(n.balance_due).toLocaleString("en-IN")}* (To be settled at turf desk)
`:`✅ *Payment: Fully Paid & Confirmed*
`,i=Number(n.advance_paid||0)>0?`💵 *Advance Paid:* ₹${Number(n.advance_paid).toLocaleString("en-IN")}
`:o?`💵 *Advance Paid:* ₹0 (Pay on Arrival)
`:"",e=n.amenities&&n.amenities.length>0?`✨ *Amenities:* ${n.amenities.join(", ")}
`:"",l=n.customer_team?` (${n.customer_team})`:"";return`🏏 *GROUND BOOKING CONFIRMATION*
🆔 *Booking ID: ${t}*
━━━━━━━━━━━━━━━━━━━━
🏟️ *Ground:* ${n.ground_name||"Match Ground"}${r}
📅 *Date:* ${$(n.date)}
⏰ *Slot Timing:* ${n.time_slot||"Full Slot"}
🏏 *Slot Type:* ${n.slot_type||"Cricket Match"}
👤 *Booked By:* ${n.customer_name}${l}
💰 *Total Rent:* ₹${Number(n.rate||0).toLocaleString("en-IN")}
`+(n.rate_breakdown?`⚡ *Rate Tier:* ${n.rate_breakdown}
`:"")+(n.coupon_code?`🏷️ *Coupon Code:* ${n.coupon_code}
`:"")+a+i+s+e+(n.notes?`📝 *Notes:* ${n.notes}
`:"")+`━━━━━━━━━━━━━━━━━━━━
📌 *Please present this Booking ID (${t}) upon arrival at the ground entry.*
_Issued by Selected Sports Ground Desk_`}function v(n,t="https://selectedsports.in/#/ground-login"){return`🏟️ *SELECTED SPORTS - GROUND DESK ACCESS*

Hello *${n.name}*,
Here are your official login credentials for the *${n.ground_name||"Ground"}* Desk & Slot Diary:

👤 *Username:* ${n.username||n.phone}
🔑 *Password:* ${n.password||n.pin}
📱 *Registered Mobile:* +91 ${n.phone}
🏟️ *Assigned Venue:* ${n.ground_name||"All Grounds"}

👉 *Dedicated Ground Desk Login Link:*
${t}

_Log in with your username and password to manage turf slots, generate unique Booking IDs, and track advance & balance payments. You can also change your password anytime inside the Ground Desk._`}function D(n,t="less_players",r=""){const o=(n==null?void 0:n.sport)==="football"||(n==null?void 0:n.game)==="football"?"⚽":"🏏",a=u(n),s=n!=null&&n.date?$(n.date):"Scheduled Match",i=n!=null&&n.time_slot?` · ${n.time_slot}`:"",e=n!=null&&n.ground?` at ${n.ground}`:"",l=`*${a}* (${s}${i}${e})`;if(t==="less_players")return`❌ *Match Cancelled*

Hi everyone, ${l} has been *cancelled* due to insufficient confirmed players.

Sorry for the inconvenience — we'll update once the next match is scheduled! ${o}`;const d=String(r||"").trim()||"unavoidable reasons";return`❌ *Match Cancelled*

Hi everyone, the match ${l} has been *cancelled* due to *${d}*.

Confirmed players please take note. Sorry for the inconvenience — we'll schedule the next game soon! ${o}`}export{v as a,f as b,P as c,D as d,_ as e,S as f,I as g,g as h,M as w};
