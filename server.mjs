const hash=async value=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),b=>b.toString(16).padStart(2,'0')).join('')
export default {async fetch(req,{DB,ADMIN_KEY}){
 const url=new URL(req.url)
 if(url.pathname!='/api')return new Response('Missing',{status:404})
 const key=req.headers.get('X-Client')||''
 const user=/^[a-f0-9-]{72}$/.test(key)?await hash(key):null
 const admin=!!ADMIN_KEY&&ADMIN_KEY.length>=24&&await hash(req.headers.get('X-Admin')||'')===await hash(ADMIN_KEY)
 const fail=(msg,status=400)=>Response.json({error:msg},{status})
 if(!user)return fail('Please sign in first',401)
 if(req.method!='POST'||req.headers.get('X-Book')!='1'||(req.headers.has('Origin')&&req.headers.get('Origin')!==url.origin))return fail('Access denied',403)
 const q=(s,...a)=>DB.prepare(s).bind(...a),now=Date.now()
 const {op,id,kind,data,state}=await req.json()
 if(op=='visit'){
 await q('INSERT INTO visits VALUES(?,?,?) ON CONFLICT(visitor) DO UPDATE SET seen=excluded.seen,views=views+excluded.views',user,data?1:0,now).run()
 return Response.json({})
 }
 if(op=='add'){
 const fields={Booking:['Name','Phone','Date','Brief'],Vendor:['Supplier','Service','Cost','Contact'],Guest:['Guest','Phone','Invitation'],Task:['Task','Deadline'],Expense:['Item','Cost']}[kind]
 if(!Object.hasOwn({Booking:1,Guest:1,Task:1,Expense:1,Vendor:1},kind)||!Array.isArray(fields)||!fields.every(k=>typeof data?.[k]=='string'&&data[k].trim()&&data[k].length<=3000)||Object.keys(data).length!==fields.length)return fail('Complete all fields')
 if(kind=='Booking'&&(!/^\d{4}-\d\d-\d\d$/.test(data.Date)||data.Date<new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Karachi'}).format(now)))return fail('Choose a future date')
 if(data.Cost&&!(Number(data.Cost)>=0&&isFinite(data.Cost)))return fail('Invalid cost')
 await q('INSERT INTO entries VALUES(?,?,?,?,?,?)',crypto.randomUUID(),user,kind,JSON.stringify(data),({Booking:'Pending',Guest:'Draft',Vendor:'Shortlisted',Task:'To do',Expense:'Unpaid'})[kind],now).run()
 }else if(op=='change'||op=='remove'){
 const row=await q('SELECT * FROM entries WHERE id=?',id).first()
 if(!row||row.owner!==user&&!(admin&&row.kind=='Booking'))return fail('Not allowed',403)
 if(op=='remove'&&row.kind!=='Booking')await q('DELETE FROM entries WHERE id=?',id).run()
 else{
 const choices={Booking:admin?['Confirmed','Declined','Cancelled']:['Cancelled'],Guest:['Invited','Attending','Declined'],Vendor:['Booked','Paid'],Task:['Done','To do'],Expense:['Paid','Unpaid']}
 if(!choices[row.kind].includes(state)||row.kind=='Booking'&&['Cancelled','Declined'].includes(row.state))return fail('Invalid action')
 await q('UPDATE entries SET state=? WHERE id=? AND state=?',state,id,row.state).run()
 }
 }
 const entries=(await q("SELECT id,kind,data,state,created,owner=? AS mine FROM entries WHERE owner=? OR (kind='Booking' AND ?=1) ORDER BY created DESC",user,user,admin?1:0).all()).results.map(r=>({...r,data:JSON.parse(r.data)}))
 const stats=admin?await q('SELECT count(*) visitors,coalesce(sum(views),0) views,count(case when seen>? then 1 end) online FROM visits',now-60000).first():null
 return Response.json({entries,admin,stats},{headers:{'Cache-Control':'no-store'}})
}}
