import{bR as c,cd as l,bC as $,ak as f}from"./index-BstRZ7Dw.js";function p(n,t){const a=(n==null?void 0:n.sport)==="football"||(n==null?void 0:n.game)==="football"?"⚽":"🏏",r=l(n),s=$(n==null?void 0:n.date),o=(n==null?void 0:n.time_slot)||"TBA",i=(n==null?void 0:n.ground)||"Match Ground";return`${a} *Selected Sports — Match Invite*
*${r}*
📅 ${s} • ⏰ ${o}
📍 ${i}

👉 Confirm your spot:
${t}`}function _(n,t){const a=`${t}/join/${n.invite_token||n.id}`;return p(n,a)}function S(n,t,a){const r=t.filter(e=>e.status==="confirmed"),s=a.reduce((e,d)=>e+Number(d.amount),0),o=r.length>0?Math.round(s/r.length):0,i=a.map(e=>`• ${e.label}: ₹${e.amount} / ${r.length} = ₹${Math.round(e.amount/(r.length||1))}`).join(`
`);return`💰 *Payment Request*
${l(n)} - ${f(n.date)}

${i}

*Your share: ₹${o}*

Pay: cricketclub@upi`}function m(n,t=[]){const a=t.filter(o=>o.status==="confirmed"),r=a.length>0?a.map((o,i)=>{var e;return`${i+1}. ${((e=o.players)==null?void 0:e.name)||"Player"}`}).join(`
`):"No one confirmed yet.",s=n.match_code||c(n);return`⏰ *Match Reminder - ${l(n)}*
🆔 *Match ID:* ${s}
📅 ${$(n.date)}
⏰ ${n.time_slot}
📍 ${n.ground}

✅ *Confirmed Squad (${a.length}):*
${r}

Match starts soon! Please be on time 🏏`}function I(n,t){const r=(n==null?void 0:n.type)==="internal"||!(n!=null&&n.our_team)?`${t}/join/${n.invite_token||n.id}`:`${t}/join/${n.invite_token||n.id}?team=a`;return p(n,r)}function P(n,t=[]){const a=t.filter(e=>e.status==="confirmed"),r=t.filter(e=>e.status==="waitlist"),s=a.length>0?a.map((e,d)=>{var u;return`${d+1}. ${((u=e.players)==null?void 0:u.name)||"Player"}`}).join(`
`):"",o=r.length>0?`

*Waiting List (${r.length}):*
${r.map((e,d)=>{var u;return`${d+1}. ${((u=e.players)==null?void 0:u.name)||"Player"}`}).join(`
`)}`:"",i=n.match_code||c(n);return`🔒 *Squad Full - ${l(n)}*
🆔 *Match ID:* ${i}
📅 ${$(n.date)}
⏰ ${n.time_slot}
📍 ${n.ground}

The squad is now full! ✅

*Confirmed Squad (${a.length}):*
${s}${o}

See you on the field 🏏`}function D(n){const t=n.booking_id||n.id||"CONFIRMED",a=n.turf_unit?` • *${n.turf_unit}*`:"",r=n.payment_option==="venue"||n.payment_method==="Pay at Venue",s=r?`💵 *Payment Mode:* Pay at Venue (Pay on Arrival)
`:`💳 *Payment Mode:* Prepaid Online (${n.payment_method||"UPI"})
`,o=Number(n.balance_due||0)>0?`⚠️ *Balance Due: ₹${Number(n.balance_due).toLocaleString("en-IN")}* (To be settled at turf desk)
`:`✅ *Payment: Fully Paid & Confirmed*
`,i=Number(n.advance_paid||0)>0?`💵 *Advance Paid:* ₹${Number(n.advance_paid).toLocaleString("en-IN")}
`:r?`💵 *Advance Paid:* ₹0 (Pay on Arrival)
`:"",e=n.amenities&&n.amenities.length>0?`✨ *Amenities:* ${n.amenities.join(", ")}
`:"",d=n.customer_team?` (${n.customer_team})`:"";return`🏏 *GROUND BOOKING CONFIRMATION*
🆔 *Booking ID: ${t}*
━━━━━━━━━━━━━━━━━━━━
🏟️ *Ground:* ${n.ground_name||"Match Ground"}${a}
📅 *Date:* ${$(n.date)}
⏰ *Slot Timing:* ${n.time_slot||"Full Slot"}
🏏 *Slot Type:* ${n.slot_type||"Cricket Match"}
👤 *Booked By:* ${n.customer_name}${d}
💰 *Total Rent:* ₹${Number(n.rate||0).toLocaleString("en-IN")}
`+(n.rate_breakdown?`⚡ *Rate Tier:* ${n.rate_breakdown}
`:"")+(n.coupon_code?`🏷️ *Coupon Code:* ${n.coupon_code}
`:"")+s+i+o+e+(n.notes?`📝 *Notes:* ${n.notes}
`:"")+`━━━━━━━━━━━━━━━━━━━━
📌 *Please present this Booking ID (${t}) upon arrival at the ground entry.*
_Issued by Selected Sports Ground Desk_`}function M(n,t="https://selectedsports.in/#/ground-login"){return`🏟️ *SELECTED SPORTS - GROUND DESK ACCESS*

Hello *${n.name}*,
Here are your official login credentials for the *${n.ground_name||"Ground"}* Desk & Slot Diary:

👤 *Username:* ${n.username||n.phone}
🔑 *Password:* ${n.password||n.pin}
📱 *Registered Mobile:* +91 ${n.phone}
🏟️ *Assigned Venue:* ${n.ground_name||"All Grounds"}

👉 *Dedicated Ground Desk Login Link:*
${t}

_Log in with your username and password to manage turf slots, generate unique Booking IDs, and track advance & balance payments. You can also change your password anytime inside the Ground Desk._`}export{M as a,p as b,I as c,S as d,_ as e,m as f,P as g,D as w};
