/* Tool LMS · standalone browser build */
(() => {
'use strict'
const origin = 'https://thcsthptbinhlong.lms.vnedu.vn'
if (location.origin !== origin || window !== window.top) return
if (window.__LMS_LOADED__) { window.dispatchEvent(new Event('lms-menu')); return }

const setImmediate = callback => setTimeout(callback, 0)

const css = ".lms-ui{\n  --lms-c:#00ff9c;\n  position:fixed;\n  right:0;\n  top:40%;\n  z-index:2147483647;\n  display:flex;\n  align-items:flex-start;\n  font:12px/1.35 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;\n  touch-action:none;\n}\n\n.lms-ui button,.lms-ui input{\n  font-family:inherit;\n}\n\n.lms-ui button{cursor:pointer}\n\n.lms-tab{\n  width:30px;\n  height:30px;\n  border:1px solid var(--lms-c);\n  border-right:0;\n  border-radius:8px 0 0 8px;\n  background:#02130b;\n  color:var(--lms-c);\n  font-size:14px;\n  padding:0;\n  box-shadow:0 0 8px var(--lms-c);\n  text-shadow:0 0 6px var(--lms-c);\n}\n\n.lms-tab.on{background:#04281a}\n\n.lms-tab.auto{\n  animation:lmsPulse 1s ease-in-out infinite;\n}\n\n.lms-body{\n  display:none;\n  flex-direction:column;\n  position:relative;\n  width:min(86vw,290px);\n  height:min(56vh,330px);\n  background:rgba(2,10,6,.95);\n  color:var(--lms-c);\n  border:1px solid var(--lms-c);\n  border-radius:10px 0 0 10px;\n  box-shadow:0 0 14px var(--lms-c),\n  inset 0 0 18px rgba(0,255,156,.07);\n  overflow:hidden;\n}\n\n.lms-body::after{\n  content:\"\";\n  position:absolute;\n  inset:0;\n  pointer-events:none;\n  background:repeating-linear-gradient(\n    0deg,\n    rgba(255,255,255,.035) 0,\n    rgba(255,255,255,.035) 1px,\n    transparent 1px,\n    transparent 3px\n  );\n}\n\n.lms-ui.open .lms-body{display:flex}\n\n.lms-head{\n  display:flex;\n  align-items:center;\n  gap:6px;\n  padding:5px 7px;\n  border-bottom:1px solid var(--lms-c);\n  flex:0 0 auto;\n}\n\n.lms-title{\n  flex:1;\n  font-weight:700;\n  letter-spacing:.5px;\n  text-shadow:0 0 6px var(--lms-c);\n  white-space:nowrap;\n  overflow:hidden;\n  text-overflow:ellipsis;\n}\n\n.lms-title::after{\n  content:\"▮\";\n  margin-left:2px;\n  animation:lmsBlink 1s steps(1) infinite;\n}\n\n.lms-back,.lms-close{\n  width:24px;\n  height:24px;\n  border:1px solid var(--lms-c);\n  background:transparent;\n  color:var(--lms-c);\n  border-radius:4px;\n  font-size:13px;\n  line-height:1;\n  padding:0;\n}\n\n.lms-marq{\n  overflow:hidden;\n  white-space:nowrap;\n  height:16px;\n  line-height:16px;\n  font-size:10px;\n  border-bottom:1px solid rgba(255,255,255,.08);\n  flex:0 0 auto;\n  text-shadow:0 0 5px var(--lms-c);\n}\n\n.lms-marq span{\n  display:inline-block;\n  padding-left:100%;\n  animation:lmsMarq 12s linear infinite;\n}\n\n.lms-stage{\n  position:relative;\n  flex:1 1 auto;\n  overflow:hidden;\n}\n\n.lms-page{\n  position:absolute;\n  inset:0;\n  overflow-y:auto;\n  padding:7px;\n  transform:translateX(100%);\n  visibility:hidden;\n  transition:transform .2s ease,visibility .2s;\n  touch-action:pan-y;\n}\n\n.lms-page.cur{\n  transform:none;\n  visibility:visible;\n}\n\n.lms-page.under{\n  transform:translateX(-25%);\n  visibility:hidden;\n}\n\n.lms-foot{\n  flex:0 0 auto;\n  border-top:1px solid var(--lms-c);\n  padding:3px 7px;\n  font-size:10px;\n  min-height:14px;\n  max-height:30px;\n  overflow:hidden;\n  opacity:.9;\n}\n\n.lms-item{\n  display:flex;\n  align-items:center;\n  gap:6px;\n  width:100%;\n  padding:7px 8px;\n  margin-bottom:5px;\n  border:1px solid var(--lms-c);\n  background:rgba(0,0,0,.35);\n  color:var(--lms-c);\n  border-radius:5px;\n  text-align:left;\n  font-size:12px;\n  text-shadow:0 0 5px var(--lms-c);\n}\n\n.lms-il{flex:1;font-weight:700}\n.lms-is{opacity:.7;font-size:10px}\n.lms-ic{opacity:.8}\n\n.lms-btn{\n  display:block;\n  width:100%;\n  padding:6px;\n  margin-bottom:5px;\n  border:1px solid var(--lms-c);\n  background:rgba(0,0,0,.35);\n  color:var(--lms-c);\n  border-radius:5px;\n  font-size:11px;\n  box-sizing:border-box;\n  text-shadow:0 0 4px var(--lms-c);\n}\n\n.lms-btn.go{\n  color:#00ff9c;\n  border-color:#00ff9c;\n}\n\n.lms-btn.no{\n  color:#ff3b3b;\n  border-color:#ff3b3b;\n}\n\n.lms-btn.sel{\n  background:var(--lms-c);\n  color:#000;\n  text-shadow:none;\n}\n\n.lms-r2{display:flex;gap:5px}\n.lms-r2 .lms-btn{flex:1}\n\n.lms-grid{\n  display:grid;\n  grid-template-columns:1fr 1fr;\n  gap:5px;\n}\n\n.lms-grid .lms-btn{margin-bottom:0}\n\n.lms-card{\n  border:1px dashed var(--lms-c);\n  border-radius:5px;\n  padding:5px 7px;\n  margin-bottom:6px;\n  font-size:11px;\n  white-space:pre-wrap;\n}\n\n.lms-note{\n  opacity:.7;\n  font-size:10px;\n  margin:2px 0 6px;\n}\n\n.lms-f{\n  display:flex;\n  align-items:center;\n  justify-content:space-between;\n  gap:8px;\n  margin-bottom:5px;\n  font-size:11px;\n}\n\n.lms-f input{\n  width:70px;\n  padding:4px 5px;\n  border:1px solid var(--lms-c);\n  border-radius:4px;\n  font-size:12px;\n  box-sizing:border-box;\n  background:#000;\n  color:var(--lms-c);\n  text-align:right;\n}\n\n.lms-in{\n  width:100%;\n  padding:6px;\n  border:1px solid var(--lms-c);\n  border-radius:5px;\n  font-size:12px;\n  box-sizing:border-box;\n  margin-bottom:6px;\n  background:#000;\n  color:var(--lms-c);\n}\n\n.lms-sw{\n  display:flex;\n  gap:6px;\n  margin-bottom:6px;\n}\n\n.lms-sw button{\n  flex:1;\n  height:24px;\n  border:2px solid transparent;\n  border-radius:12px;\n  padding:0;\n}\n\n.lms-sw button.sel{\n  border-color:#fff;\n  box-shadow:0 0 8px currentColor;\n}\n\n.lms-res{\n  font-size:10px;\n  max-height:90px;\n  overflow:auto;\n  border:1px solid rgba(255,255,255,.12);\n  border-radius:5px;\n  padding:4px 6px;\n  margin:0 0 6px;\n  white-space:pre-wrap;\n}\n\n.lms-auto-log{\n  font-size:11px;\n  margin:4px 0;\n  min-height:14px;\n  font-weight:700;\n}\n\n.lms-splash{\n  --lms-c:#00ff9c;\n  position:fixed;\n  inset:0;\n  z-index:2147483647;\n  background:#000;\n  color:var(--lms-c);\n  font:13px/1.5 ui-monospace,monospace;\n  display:flex;\n  align-items:center;\n  justify-content:center;\n  opacity:1;\n  transition:opacity .35s;\n  overflow:hidden;\n}\n\n.lms-splash.out{opacity:0}\n\n.lms-splash canvas{\n  position:absolute;\n  inset:0;\n  width:100%;\n  height:100%;\n  opacity:.75;\n}\n\n.lms-sbox{\n  position:relative;\n  box-sizing:border-box;\n  width:92vw;\n  max-width:420px;\n  padding:20px 16px;\n  background:rgba(0,0,0,.85);\n  border:1px solid var(--lms-c);\n  border-radius:8px;\n  box-shadow:0 0 25px var(--lms-c);\n}\n\n.lms-slog{\n  margin:0 0 15px;\n  white-space:pre-wrap;\n  overflow-wrap:anywhere;\n  min-height:9em;\n  font:inherit;\n  font-size:clamp(10px,3.1vw,13px);\n  line-height:1.8;\n  text-shadow:0 0 6px var(--lms-c);\n}\n\n.lms-sbig{\n  position:relative;\n  font-weight:800;\n  font-size:clamp(20px,8vw,40px);\n  letter-spacing:3px;\n  text-align:center;\n  text-transform:uppercase;\n  text-shadow:0 0 12px var(--lms-c);\n  opacity:0;\n  transform:scale(.92);\n  transition:opacity .3s,transform .3s;\n  word-break:break-word;\n}\n\n.lms-sbig.show{\n  opacity:1;\n  transform:none;\n  animation:lmsGlitch 1.1s infinite;\n}\n\n.lms-sbig::before,.lms-sbig::after{\n  content:attr(data-t);\n  position:absolute;\n  left:0;\n  top:0;\n  width:100%;\n  overflow:hidden;\n}\n\n.lms-sbig::before{\n  color:#ff2bd6;\n  clip-path:inset(0 0 55% 0);\n  animation:lmsG1 1.3s infinite steps(2);\n}\n\n.lms-sbig::after{\n  color:#00e5ff;\n  clip-path:inset(55% 0 0 0);\n  animation:lmsG2 1.7s infinite steps(2);\n}\n\n.lms-ssub{\n  margin-top:16px;\n  text-align:center;\n  opacity:.85;\n  font-size:12px;\n  animation:lmsBlink 1.2s steps(1) infinite;\n}\n\n@keyframes lmsBlink{\n  50%{opacity:0}\n}\n\n@keyframes lmsPulse{\n  50%{box-shadow:0 0 16px var(--lms-c)}\n}\n\n@keyframes lmsMarq{\n  from{transform:translateX(0)}\n  to{transform:translateX(-100%)}\n}\n\n@keyframes lmsGlitch{\n  0%,100%{transform:none}\n  92%{transform:translate(1px,-1px)}\n  94%{transform:translate(-2px,1px)}\n  96%{transform:none}\n}\n\n@keyframes lmsG1{\n  0%{transform:translate(-2px,0)}\n  50%{transform:translate(2px,-1px)}\n  100%{transform:translate(-1px,1px)}\n}\n\n@keyframes lmsG2{\n  0%{transform:translate(2px,0)}\n  50%{transform:translate(-2px,1px)}\n  100%{transform:translate(1px,-1px)}\n}\n\n@media(prefers-reduced-motion:reduce){\n  .lms-splash *,.lms-ui *{\n    animation:none!important;\n    transition:none!important;\n  }\n}"

const flags = { reader: true, lookup: true, watch: true, video: true }
const transitions = {
  IDLE: ['SCANNING', 'STOPPED'], SCANNING: ['PROCESSING','WAITING_USER','PAUSED','STOPPED','ERROR'],
  PROCESSING: ['WAITING_USER','PAUSED','STOPPED','ERROR'], WAITING_USER: ['PROCESSING','RESUMING','COMPLETED','PAUSED','STOPPED','ERROR'],
  RESUMING: ['SCANNING','PAUSED','STOPPED','ERROR'], COMPLETED: ['SCANNING','STOPPED'],
  ERROR: ['RESUMING','STOPPED'], PAUSED: ['RESUMING','STOPPED'], STOPPED: ['SCANNING','RESUMING']
}
function transition(from, to) {
  if (!transitions[from]?.includes(to)) throw Error('Chuyển trạng thái không hợp lệ: '+from+' → '+to)
  return to
}
function uiSettings(ui) {
  const place = value => Number.isFinite(value) && value>=0 && value<=100000 ? Math.round(value) : null
  return { x: place(ui?.x), y: place(ui?.y), folded: ui?.folded===true }
}
function lessonTask(input) {
  const url = new URL(input.url)
  if (url.origin !== origin || url.username || url.password || !/^\/app\/vao-hoc\/[\w-]+\/bai-hoc\/[\w-]+\/?$/.test(url.pathname)) throw Error('Chỉ thêm liên kết học liệu chính thức.')
  return { url: origin+url.pathname.replace(/\/$/,''), course: String(input.course || url.pathname.split('/')[3]).slice(0,160),
    title: String(input.title || url.pathname.split('/')[5]).slice(0,160),
    ...(typeof input.chapter==='string' && input.chapter ? {chapter:input.chapter.slice(0,320)} : {}),
    ...(typeof input.kind==='string' && input.kind ? {kind:input.kind.slice(0,60)} : {}),
    ...(input.followCompletion===true ? {followCompletion:true} : {}) }
}

class Scheduler {
  pending = null
  controller = null
  stalled = false   // the caller gave up but the work still owns the reader
  run(work, {timeout=30000, retries=1, grace=2000, retryDelay=500}={}) {
    if (this.pending) return this.pending
    const controller = new AbortController()
    this.controller = controller
    // Work that ignores its signal keeps ownership until it really settles.
    let running = Promise.resolve()
    const bounded = async (promise, signal) => {
      let onAbort, timer
      const stuck = new Promise((_, reject) => {
        onAbort = () => { timer = setTimeout(() => reject(signal.reason), grace) }
        if (signal.aborted) onAbort()
        else signal.addEventListener('abort', onAbort, {once:true})
      })
      try { return await Promise.race([promise, stuck]) }
      finally { signal.removeEventListener('abort', onAbort); clearTimeout(timer) }
    }
    const execute = async () => {
      for (let attempt=0;;attempt++) {
        controller.signal.throwIfAborted()
        const clock = new AbortController()
        const timer = setTimeout(()=>clock.abort(new DOMException('Tác vụ hết giờ','TimeoutError')),timeout)
        const signal = AbortSignal.any([controller.signal,clock.signal])
        let done = false
        try {
          const attemptWork = Promise.resolve(work(signal)).finally(() => { done = true })
          running = attemptWork.catch(() => {})
          const result = await bounded(attemptWork, signal)
          signal.throwIfAborted()
          return result
        } catch (error) {
          controller.signal.throwIfAborted()
          if (!done && signal.aborted) throw signal.reason
          if (error.permanent || error.name==='SyntaxError' || attempt>=retries) throw clock.signal.reason || error
          let pause
          try { await abortable(new Promise(resolve => { pause = setTimeout(resolve, retryDelay) }), controller.signal) }
          finally { clearTimeout(pause) }
        } finally { clearTimeout(timer) }
      }
    }
    const release = () => { this.pending=null; this.controller=null; this.stalled=false }
    let settled = false
    const result = Promise.resolve().then(execute).finally(async () => {
      // Release before the caller resumes when the work already finished; otherwise release later.
      const drained = running.then(() => { settled = true })
      await Promise.race([drained, new Promise(resolve => setImmediate(resolve))])
      if (settled) release()
      else { this.stalled=true; void drained.then(release) }
    })
    this.pending = result
    return result
  }
  cancel() { this.controller?.abort() }
}

const offline = /net::ERR_(INTERNET_DISCONNECTED|NETWORK_CHANGED|NAME_NOT_RESOLVED|ADDRESS_UNREACHABLE|TIMED_OUT|CONNECTION_\w+)|page\.goto: Timeout/
const recoveryDelays = [5000, 15000, 45000]

class Engine {
  scheduler = new Scheduler()
  log = []
  question = null
  answer = null
  signature = ''
  recoverAt = null
  recoveries = 0
  disconnected = false
  constructor(store, adapters, {now=Date.now, run={}}={}) {
    this.now=now
    this.runOptions=run
    this.store=store
    this.io=adapters
    const {recovered,...state}=store.load()
    this.state=state
    if (recovered) this.record('Checkpoint hỏng đã được giữ riêng; bắt đầu hàng đợi trống')
  }
  record(event) {
    this.log.push({at:new Date().toISOString(),event})
    if (this.log.length>24) this.log.shift()
  }
  change(status) {
    const next={...this.state,status:transition(this.state.status,status)}
    this.store.save(next)
    this.state=next
    this.record(status)
  }
  enqueue(input) {
    const item=lessonTask(input)
    if (this.state.queue.some(t=>t.url===item.url)) return
    this.store.save({...this.state,queue:[...this.state.queue,item]})
    this.state.queue.push(item)
    this.record('Thêm học liệu')
  }
  flag(key, enabled) {
    if (!Object.hasOwn(flags,key) || typeof enabled!=='boolean') throw Error('Công tắc không hợp lệ.')
    const next={...this.state,flags:{...this.state.flags,[key]:enabled}}
    this.store.save(next)
    this.state=next
    if (key==='reader' || key==='lookup') {
      this.scheduler.cancel()
      this.clearResult()
      if (this.state.status==='PROCESSING') this.change('WAITING_USER')
      if (this.state.status==='WAITING_USER') this.change('RESUMING')
    }
  }
  setUi({x,y,folded}) {
    const next={...this.state,ui:uiSettings({x,y,folded})}
    this.store.save(next)
    this.state=next
  }
  cancelRecovery() { this.recoverAt=null; this.recoveries=0 }
  clearResult() { this.question=null; this.answer=null; this.signature=''; this.disconnected=false }
  start() {
    if (!this.state.queue.length || !['IDLE','STOPPED','COMPLETED'].includes(this.state.status)) return
    this.cancelRecovery()
    this.clearResult()
    this.change('SCANNING')
  }
  pause() {
    if (!['RESUMING','SCANNING','PROCESSING','WAITING_USER'].includes(this.state.status)) return
    this.scheduler.cancel()
    this.change('PAUSED')
  }
  resume() {
    if (!this.state.queue.length || !['PAUSED','ERROR','STOPPED'].includes(this.state.status)) return
    this.cancelRecovery()
    this.clearResult()
    this.change('RESUMING')
  }
  stop() {
    this.cancelRecovery()
    if (this.state.status==='STOPPED') return
    this.scheduler.cancel()
    this.clearResult()
    this.change('STOPPED')
  }
  next() {
    if (this.state.status!=='WAITING_USER') return
    this.scheduler.cancel()
    const queue=this.state.queue.slice(1)
    const status=transition(this.state.status,queue.length?'RESUMING':'COMPLETED')
    const next={...this.state,queue,status}
    this.store.save(next)
    this.state=next
    this.clearResult()
    this.record(status)
  }
  async tick() {
    if (this.state.status==='ERROR' && this.recoverAt!==null && this.now()>=this.recoverAt && !this.scheduler.pending) {
      this.recoverAt=null
      this.clearResult()
      this.change('RESUMING')
    }
    if (this.scheduler.stalled && ['SCANNING','RESUMING'].includes(this.state.status)) {
      this.change('ERROR')
      this.record('Tác vụ cũ chưa kết thúc. Tải lại tab học liệu rồi chọn Resume.')
      return
    }
    const {status,queue,flags}=this.state
    if (!queue.length || !['SCANNING','RESUMING','WAITING_USER'].includes(status) || this.scheduler.pending) return
    if (status==='WAITING_USER' && !flags.watch) return
    const task=queue[0]
    try {
      await this.scheduler.run(async signal=>{
        if (this.state.status==='RESUMING') this.change('SCANNING')
        if (this.state.status==='SCANNING') await this.io.open(task,signal)
        signal.throwIfAborted()
        if (!this.io.current(task)) { this.pause(); return }
        // While watching nothing navigates, so a lost connection raises no error by itself.
        if (this.state.status==='WAITING_USER' && this.io.online) {
          const online=await this.io.online(signal)
          signal.throwIfAborted()
          if (online===this.disconnected) {
            this.disconnected=!online
            this.record(online?'Có mạng trở lại':'Mất mạng, tạm ngừng đọc; tự đọc tiếp khi có mạng')
          }
          if (!online) return
        }
        const question=flags.reader ? await this.io.read(signal) : null
        signal.throwIfAborted()
        if (!this.io.current(task)) { this.pause(); return }
        const signature=JSON.stringify(question && [question.number,question.stem,question.choices])
        if (signature!==this.signature || this.state.status!=='WAITING_USER') {
          if (this.state.status!=='PROCESSING') this.change('PROCESSING')
          const answer=question && flags.lookup ? await this.io.lookup([question.stem,...question.choices].join('\n'),signal,question) : null
          signal.throwIfAborted()
          if (!this.io.current(task)) { this.pause(); return }
          this.question=question; this.answer=answer; this.signature=signature
          this.change('WAITING_USER')
        }
        this.recoveries=0
      }, this.runOptions)
    } catch (error) {
      if (error.name!=='AbortError' && ['SCANNING','PROCESSING','WAITING_USER','RESUMING'].includes(this.state.status)) {
        this.change('ERROR')
        this.record(error.name==='TimeoutError'?'Hết thời gian chờ':error.permanent?error.message:'Lỗi đọc học liệu')
        if (offline.test(error.message) && this.recoveries<recoveryDelays.length) {
          const wait=recoveryDelays[this.recoveries++]
          this.recoverAt=this.now()+wait
          this.record('Mất kết nối, thử lại sau '+wait/1000+' giây (Stop để hủy)')
        }
      }
    }
  }
}

function watchLessonDocument(doc, onChange, panelHost) {
  let timer
  function notify() {
    if (panelHost && !panelHost.isConnected && doc.body) doc.body.append(panelHost)
    if (timer!==undefined) return
    timer=setTimeout(()=>{timer=undefined;onChange()},200)
  }
  const observer=new MutationObserver(notify)
  observer.observe(doc.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['src']})
  const loaded=e=>{if(e.target?.matches?.('iframe,audio,video,source'))notify()}
  doc.addEventListener('load',loaded,true)
  return ()=>{observer.disconnect();doc.removeEventListener('load',loaded,true);clearTimeout(timer)}
}

const catalogPaths = {
  courses: '/service/course/getListCourseStudent',
  course: '/module/lms/service/course/detailCourse',
  types: '/service/course/getSectionType',
  lessons: '/service/course/getListSectionV2',
  task: '/service/study/getNhiemVuStudyInformation'
}

// Project only catalogue metadata. Keep LMS state in the browser.
function rowsFrom(payload, kind) {
  if (payload?.success === false) return []
  const data = payload?.data
  if (kind === 'course' && data?.course?.id) {
    const course = data.course
    return [{ id: course.id, title: course.name, topics: data.courseChudes?.length,
      startDate: course.start_date, endDate: course.end_date }]
  }
  if (kind === 'types' && (typeof data === 'number' || typeof data === 'string')) return [{ sectionType: data }]
  if (Array.isArray(data?.tree)) {
    const lessons = []
    const walk = (nodes, chapter = '') => {
      for (const node of nodes) {
        if ([0, '0', false].includes(node.permission?.read)) continue
        if (node.module_id) lessons.push({
          title: node.title, id: node.instance || node.id, course: node.course_id,
          courseModule: node.course_module_id, module: node.module_id,
          classification: materialType(node.detail?.module_model_class), progress: node.completion_state,
          chapter, kind: lessonKind(node.detail?.module_model_class, node.title)
        })
        if (Array.isArray(node.children)) walk(node.children, node.module_id ? chapter : [chapter,node.title].filter(Boolean).join(' › '))
      }
    }
    walk(data.tree)
    return lessons
  }
  if (data?.courseModule && data?.hocLieu) {
    const cm = data.courseModule
    return [{ title: data.hocLieu.title, id: cm.instance, course: cm.course_id, courseModule: cm.id,
      module: cm.module_id, classification: data.hocLieu.name_scorm ? 'SCORM' : data.hocLieu.type,
      progress: cm.complete_state?.completion_state }]
  }
  const rows = []
  const visit = value => {
    if (Array.isArray(value)) { value.forEach(visit); return }
    if (!value || typeof value !== 'object') return
    const primitive = (...keys) => keys.map(k => value[k]).find(v => typeof v === 'string' || typeof v === 'number')
    const title = primitive('name', 'title', 'ten_khoa_hoc', 'section_name', 'lesson_name', 'ten_nhiem_vu', 'course_name', 'ten')
    const id = primitive('id', '_id', 'instance', 'lesson_id', 'course_id', 'nhiemVuId')
    if (title || id !== undefined) {
      rows.push(Object.fromEntries(Object.entries({
        id, title, module: primitive('module', 'module_id', 'module_name', 'section_type', 'type'),
        progress: primitive('progress', 'percent_complete', 'completion_status', 'tien_do')
      }).filter(([, v]) => v !== undefined)))
    }
    for (const key of ['data', 'result', 'rows', 'items', 'list', 'records', 'courses', 'sections', 'lessons', 'children', 'modules', 'activities']) {
      if (value[key]) visit(value[key])
    }
  }
  visit(payload)
  return rows
}

function materialType(model) {
  const name = typeof model === 'string' ? model.split('\\').pop() : ''
  if (name === 'lessonScormModel') return 'SCORM'
  if (name === 'CocCuocThi') return 'Bài thi'
  if (/video/i.test(name)) return 'Video'
  return name || undefined
}

function lessonKind(model, title) {
  const type = String(model || '').split('\\').pop().toLowerCase()
  const label = String(title || '').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
  if (/cuocthi|exam/.test(type)) return 'Bài thi'
  if (/audio|podcast/.test(type)) return 'Audio'
  if (/video/.test(type)) return 'Video'
  if (/pdf|document|resourcefile/.test(type)) return 'Tài liệu'
  if (/luyen tap|thuc hanh|bai tap|practice|quiz/.test(label)) return 'Luyện tập'
  if (/ly thuyet|li thuyet|kien thuc|bai giang|theory/.test(label)) return 'Lý thuyết'
  if (/audio|podcast/.test(label)) return 'Audio'
  if (/video/.test(label)) return 'Video'
  if (/tai lieu|\.pdf\b/.test(label)) return 'Tài liệu'
  return materialType(model) || 'Học liệu'
}

const heading = /^(?:C\u00E2u|C\u00E1u|Cau|Clu)(?: h\u1ECFi)?\s+(\d+)\s*[:.]\s*(.*)$/iu
const choice = /^([A-D])[.)]\s+(.+)$/u
const compact = value => value.normalize('NFC').replace(/\s+/gu, ' ').trim()

function questionFromOCR(text) {
  const lines = text.split(/\r?\n/u).map(compact).filter(Boolean)
  const start = lines.findIndex(line => heading.test(line))
  if (start < 0) return null
  const [, n, first] = heading.exec(lines[start])
  const body = [first]
  const options = []
  for (const line of lines.slice(start + 1)) {
    const m = choice.exec(line)
    if (m) {
      if (m[1] !== 'ABCD'[options.length]) return null
      options.push(line)
      if (options.length === 4) break
    } else if (heading.test(line)) return null
    else if (options.length) options[options.length - 1] += ' ' + line
    else body.push(line)
  }
  const stem = compact(body.join(' '))
  return stem && options.length === 4 ? { number: Number(n), stem, choices: options } : null
}

function normalize(text) {
  return text.normalize('NFC').trim().replace(/\s+/gu, ' ')
}

function bankKey(text) {
  return normalize(text).replace(/(?<![\p{L}\p{M}\p{N}_])_{3,}(?![\p{L}\p{M}\p{N}_])/gu, '___')
}

// On-device OCR using tesseract.js WASM from CDN. No laptop required.
// Loaded lazily on first use; the worker stays alive until the tool is closed.
const ocrCdn = {
  lib: 'https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js',
  core: 'https://cdn.jsdelivr.net/npm/tesseract.js-core@7.0.0/',
  worker: 'https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/worker.min.js',
}
let ocrWorker = null
let ocrLoading = null

function ensureTesseractLib() {
  if (typeof Tesseract !== 'undefined') return Promise.resolve()
  if (!ocrLoading) {
    ocrLoading = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = ocrCdn.lib
      script.crossOrigin = 'anonymous'
      script.onload = resolve
      script.onerror = () => {
        ocrLoading = null
        reject(Object.assign(Error('Không tải được thư viện OCR từ CDN.'),
          { publicMessage: 'Không tải được thư viện OCR. Kiểm tra kết nối mạng.' }))
      }
      document.head.append(script)
    })
  }
  return ocrLoading
}

async function getOcrWorker() {
  await ensureTesseractLib()
  if (ocrWorker) return ocrWorker
  ocrWorker = await Tesseract.createWorker('vie+eng', 1, {
    corePath: ocrCdn.core,
    workerPath: ocrCdn.worker,
    cacheMethod: 'none',
    workerBlobURL: true,
  })
  await ocrWorker.setParameters({ tessedit_pageseg_mode: Tesseract.PSM.SINGLE_BLOCK })
  return ocrWorker
}

async function ocrImageFile(file) {
  const worker = await getOcrWorker()
  const bitmap = await createImageBitmap(file)
  // Downscale large screenshots to bound memory on phones.
  const maxSide = 1600
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height))
  const w = Math.round(bitmap.width * scale)
  const h = Math.round(bitmap.height * scale)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  ctx.drawImage(bitmap, 0, 0, w, h)
  bitmap.close()
  const { data } = await worker.recognize(canvas)
  return { text: data.text.trim(), confidence: data.confidence }
}

function terminateOcr() {
  if (ocrWorker) { ocrWorker.terminate(); ocrWorker = null }
  ocrLoading = null
}

const prefix = 'vnedu.tool-lms.v1.'
const colors = [['Xanh lá','#00ff9c'],['Lam','#00e5ff'],['Hồng','#ff2bd6'],['Hổ phách','#ffb000'],['Đỏ','#ff3b3b']]
const defaults = {text:'ACCESS GRANTED',color:colors[0][1],splash:true,rain:true}
function stored(key, fallback) {
  try { return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback }
  catch { return fallback }
}
const save = (key, value) => localStorage.setItem(prefix + key, JSON.stringify(value))
const life = new AbortController()
const listen = (target, event, fn) => target.addEventListener(event, fn, {signal:life.signal})
let theme = {...defaults,...stored('theme', {})}
let bank = stored('bank', [])
let courses = [], lessons = [], courseId = '', reportedProgress = ''
let catalogRequest, lastRoute = location.pathname, interval, introCleanup
let readHint = '', lastLog = '', lastModel = ''
let material = null, catalogueFor = '', materialRows = []
let completionWatch = null
const host = document.createElement('aside')
const root = host.attachShadow({mode:'open'})
const node = (tag, cls, text) => {
  const el = document.createElement(tag)
  if (cls) el.className = cls
  if (text != null) el.textContent = text
  return el
}
const style = node('style', '', css + `
  :host{all:initial}.lms-ui{max-width:100vw}.lms-page{box-sizing:border-box}.lms-in{box-sizing:border-box}
  .lms-head,.lms-tab{touch-action:none}.lms-body{max-height:83dvh}.lms-ui{touch-action:auto}
  .lms-note,.lms-card,.lms-foot{overflow-wrap:anywhere}.lms-btn:disabled{opacity:.45}
  .lms-splash{touch-action:manipulation}.lms-ui :focus-visible{outline:2px solid currentColor}
`)
const hostRoot = document.body || document.documentElement
const ui = node('div','lms-ui open')
const tab = node('button','lms-tab','›_')
tab.setAttribute('aria-label','Menu LMS')
const body = node('section','lms-body')
body.setAttribute('aria-label','LMS Assistant')
const head = node('header','lms-head'), title = node('b','lms-title')
const back = node('button','lms-back','‹'), close = node('button','lms-close','×')
back.setAttribute('aria-label','Quay lại')
close.setAttribute('aria-label','Thu gọn')
const bannerBox = node('div','lms-marq'), banner = node('span')
const stage = node('div','lms-stage'), foot = node('output','lms-foot','Sẵn sàng')
head.append(back,title,close)
bannerBox.append(banner)
body.append(head,bannerBox,stage,foot)
ui.append(tab,body)
root.append(style,ui)
hostRoot.append(host)
const pages = new Map(), historyStack = ['LMS//ASSISTANT']
function addPage(name) {
  const page = node('div','lms-page')
  pages.set(name,page)
  stage.append(page)
  return page
}
function renderPage() {
  const current = historyStack.at(-1)
  for (const [name,page] of pages) {
    page.classList.toggle('cur', name === current)
    page.classList.toggle('under', name !== current && historyStack.includes(name))
    page.inert = name !== current
  }
  title.textContent = current
  back.hidden = historyStack.length < 2
}
function go(name) {
  if (historyStack.at(-1) !== name) historyStack.push(name)
  renderPage()
}
function button(label, fn, cls = '') {
  const el = node('button','lms-btn ' + cls,label)
  el.type = 'button'
  el.onclick = async () => {
    try { await fn(); refresh() }
    catch (error) {
      if (error.name !== 'AbortError' && !life.signal.aborted) notice(error.publicMessage || 'Thao tác chưa hoàn tất. Kiểm tra kết nối và quyền truy cập.')
    }
  }
  return el
}
function notice(message) {
  foot.textContent = message
  engine.record(message)
  refresh()
}
const fail = message => Object.assign(Error(message),{publicMessage:message})
// Keep the controller alive when an official lesson link reloads the document.
let studyTab
function studyDocument() {
  if (!studyTab) return document
  try {
    if (!studyTab.closed && studyTab.location.origin === origin) return studyTab.document
  } catch { /* A login redirect can leave the school origin. */ }
  return null
}
function currentTask(task) {
  const doc = studyDocument()
  return !!doc && origin + doc.location.pathname.replace(/\/$/,'') === task.url
}
function openStudyTab(task, separate = false) {
  if (!task || currentTask(task) && (!separate || studyTab)) return
  if (!separate && location.origin + location.pathname.replace(/\/$/,'') === task.url) {
    studyTab = null
    return
  }
  // Called synchronously by Start/Resume/Next, while the user gesture is active.
  if (studyTab && studyDocument()) studyTab.location.assign(task.url)
  else studyTab = window.open(task.url, '_blank')
  if (!studyTab) throw fail('Brave chưa mở được tab học liệu. Cho phép mở tab hoặc mở bài rồi chạy AUTO.')
}
function loadState() {
  const state = stored('engine', {})
  let queue = []
  try { queue = (state.queue || []).slice(0,200).map(lessonTask) } catch { /* Invalid saved task. */ }
  const inactive = ['STOPPED','COMPLETED','IDLE'].includes(state.status)
  return {version:1,status:queue.length ? (inactive ? state.status : 'PAUSED') : 'IDLE',
    flags:{...flags},queue,ui:uiSettings(state.ui)}
}
function accessibleDocs(doc = studyDocument()) {
  if (!doc) return []
  const docs = [doc]
  for (const frame of doc.querySelectorAll('iframe')) {
    if (!frame.checkVisibility() || !frame.getBoundingClientRect().height) continue
    try { if (frame.contentDocument?.body) docs.push(...accessibleDocs(frame.contentDocument)) } catch { /* Isolated player. */ }
  }
  return docs
}
function mediaElement() {
  for (const doc of accessibleDocs().reverse()) {
    for (const el of doc.querySelectorAll('video,audio')) {
      if (el.checkVisibility() || el.tagName==='AUDIO' && !el.paused) return el
    }
  }
  return null
}
function visibleTheory() {
  for (const doc of accessibleDocs().reverse()) {
    const section=doc.querySelector('article,[role="document"],.lesson-content,.learning-content') ||
      (doc!==studyDocument() ? doc.body : null)
    if (!section) continue
    const text=[...section.querySelectorAll('h1,h2,h3,p,li')].filter(el=>el.checkVisibility() && !el.closest('nav,header,footer,aside'))
      .map(el=>el.innerText.trim()).filter(Boolean)
    if (text.length) return [...new Set(text)].slice(0,3).join(' ').slice(0,450)
  }
  return ''
}
function readVisible() {
  if (['Lý thuyết','Audio','Video','Tài liệu'].includes(material?.kind)) {
    const media=mediaElement()
    const excerpt=visibleTheory()
    readHint=[material.kind,media && (media.tagName.toLowerCase()+' · '+(media.ended?'Đã phát hết':media.paused?'Tạm dừng':'Đang phát')+' · '+media.playbackRate+'×'),
      excerpt || (media?'':'Mở nội dung trong trình phát nhúng.')].filter(Boolean).join('\n')
    return null
  }
  for (const doc of accessibleDocs().reverse()) {
    const roots=[doc]
    const candidates=new Map()
    for (const root of roots) {
      for(const el of root.querySelectorAll('*'))if(el!==host && el.shadowRoot && el.checkVisibility())roots.push(el.shadowRoot)
      const text=root.body?.innerText ?? [...root.children].filter(el=>el.checkVisibility()).map(el=>el.innerText||'').join('\n')
      for(const block of text.split(/(?=^Câu(?: hỏi)?\s+\d+\s*[:.])/imu)){
        const q=questionFromOCR(block)
        if(q)candidates.set(JSON.stringify(q),q)
      }
    }
    if (candidates.size === 1) { readHint = ''; return candidates.values().next().value }
  }
  readHint = 'Chưa đọc được một câu đầy đủ. Bạn có thể dán câu trong TRA CỨU.'
  return null
}
function lookup(text) {
  const key = bankKey(text)
  const match = bank.find(row => [row.question,[row.question,...(row.choices || [])].join(' ')].some(value => bankKey(value) === key))
  return match ? {source:'bank',explanation:match.explanation} : null
}
const engine = new Engine({load:loadState, save:s => save('engine',s)},{
  current:currentTask, online:() => navigator.onLine,
  async open(task, signal) {
    const deadline = Date.now()+15000
    while (!currentTask(task)) {
      signal.throwIfAborted()
      if (!studyTab || studyTab.closed || Date.now() >= deadline) {
        throw Object.assign(Error('Kiểm tra tab học liệu và chọn RESUME để đọc tiếp.'),{permanent:true})
      }
      await new Promise(resolve => setTimeout(resolve,150))
    }
    const [, , , id,, lessonId]=new URL(task.url).pathname.split('/')
    material=task
    if(catalogueFor!==id){
      try {
        const rows=await requestRows('lessons',{course_id:id,use_instance_as_id:'true'},signal)
        signal.throwIfAborted()
        materialRows=rows
        catalogueFor=id
      } catch(error){if(signal.aborted)throw error}
    }
    if(catalogueFor===id)material=materialRows.find(row=>String(row.id)===lessonId) || task
  },
  read:readVisible, lookup
})
const home = addPage('LMS//ASSISTANT')
const overview = node('div','lms-card')
const homeGrid = node('div','lms-grid')
home.append(overview,homeGrid)
for (const name of ['AUTO','KHÓA HỌC','BÀI HỌC','TRA CỨU','TIẾN TRÌNH','TỐC ĐỘ','DỮ LIỆU','GIAO DIỆN','NHẬT KÝ']) {
  addPage(name)
  homeGrid.append(button(name,() => go(name)))
}
function enqueueCurrent() {
  try { engine.enqueue({url:location.href,title:document.title}) }
  catch { throw fail('Mở một học liệu hoặc thêm học liệu vào hàng đợi trước.') }
}
function start() {
  if (!engine.state.queue.length) enqueueCurrent()
  const first=engine.state.queue[0]
  openStudyTab(first, first.followCompletion && engine.state.queue.length>1)
  completionWatch=null
  engine.start()
  return tick()
}
function resume() {
  const first=engine.state.queue[0]
  openStudyTab(first, first?.followCompletion && engine.state.queue.length>1)
  completionWatch=null
  engine.resume()
  return tick()
}
function stop() { completionWatch=null; catalogRequest?.abort(); engine.stop(); refresh() }
function rescan() {
  if (engine.state.status === 'WAITING_USER') { engine.pause(); engine.resume() }
  if (['RESUMING','SCANNING'].includes(engine.state.status)) return tick()
  const q = readVisible()
  search.value = q ? [q.stem,...q.choices].join('\n') : ''
  go('TRA CỨU')
  queryAnswer.textContent = q ? 'Đã đọc câu ' + q.number : readHint
}
const toggle = button('Bật theo dõi',() => {
  if (active()) return stop()
  if (['PAUSED','ERROR'].includes(engine.state.status)) return resume()
  return start()
})
home.append(toggle,button('Quét lại',rescan))
const active = () => ['SCANNING','RESUMING','WAITING_USER','PROCESSING'].includes(engine.state.status)
const auto = pages.get('AUTO'), controls = node('div','lms-grid'), monitor = node('div','lms-card')
const startButton = button('START',start,'go'), pauseButton = button('PAUSE',() => {completionWatch=null;engine.pause()})
const resumeButton = button('RESUME',resume), stopButton = button('STOP',stop,'no')
controls.append(startButton,pauseButton,resumeButton,stopButton)
const next = button('Học liệu kế tiếp',async () => {
  openStudyTab(engine.state.queue[1])
  engine.next()
  await tick()
})
const logView = node('pre','lms-res'), autoLog = node('pre','lms-res')
const copy = () => navigator.clipboard.writeText(engine.log.map(row => row.at+' '+row.event).join('\n'))
auto.append(controls,monitor,next,autoLog,button('Sao chép nhật ký',copy))
pages.get('NHẬT KÝ').append(logView,button('Sao chép nhật ký',copy))
async function requestRows(kind, fields, taskSignal) {
  catalogRequest?.abort()
  const request = catalogRequest = new AbortController()
  const signal = AbortSignal.any([life.signal,request.signal,AbortSignal.timeout(15000),...(taskSignal?[taskSignal]:[])])
  const url = new URL(catalogPaths[kind], origin)
  const coursesRequest = kind === 'courses'
  const form = new FormData()
  for (const [k,v] of Object.entries(fields)) (coursesRequest ? form : url.searchParams).set(k,v)
  try {
    const r = await fetch(url,{method:coursesRequest?'POST':'GET',body:coursesRequest?form:undefined,
      credentials:'same-origin',redirect:'error',signal})
    if (!r.ok || !r.headers.get('content-type')?.includes('json')) throw fail('Mở danh mục chính thức và kiểm tra phiên đăng nhập.')
    const payload = await r.json()
    signal.throwIfAborted()
    if (payload?.success === false) throw fail('LMS từ chối truy cập danh mục.')
    return rowsFrom(payload,kind).filter(row => /^[\w-]+$/.test(String(row.id ?? '')))
  } finally { if (catalogRequest === request) catalogRequest = null }
}
const courseList = node('div'), lessonList = node('div'), progress = node('div','lms-card')
let more
async function getCourses(append = false) {
  const start = append ? Number(more.dataset.offset) : 0
  const rows = await requestRows('courses',{tab:'',mon_id:'',keyword:'',start:String(start),limit:'50',start_date:''})
  courses = [...new Map([...(append ? courses : []),...rows].map(r => [String(r.id),r])).values()]
  more.dataset.offset = String(start + 50)
  more.hidden = rows.length < 50
  courseList.replaceChildren(...courses.map(row => button(row.title || String(row.id),() => getLessons(row))))
  notice(courses.length+' khóa học')
}
async function getLessons(course) {
  const rows = await requestRows('lessons',{course_id:String(course.id),use_instance_as_id:'true'})
  lessons = rows
  courseId = String(course.id)
  catalogueFor=courseId
  materialRows=rows
  reportedProgress = rows.filter(r=>r.progress != null).map(r=>r.title+' · '+String(r.progress)).join('\n')
  const makeTask=row=>({title:row.title,course:course.title,chapter:row.chapter,kind:row.kind,url:origin+'/app/vao-hoc/'+course.id+'/bai-hoc/'+row.id})
  lessonList.replaceChildren(...rows.map((row,index) => {
    const task = makeTask(row)
    const item = node('div','lms-card',[row.chapter,row.title,row.kind].filter(Boolean).join(' · '))
    item.dataset.lessonUrl = task.url
    if(row.chapter && rows[index-1]?.chapter!==row.chapter){
      const chapter=[]
      for(let i=index;i<rows.length && rows[i].chapter===row.chapter;i++){
        if(['Lý thuyết','Luyện tập','Tài liệu','Audio','Video'].includes(rows[i].kind))chapter.push(rows[i])
      }
      if(chapter.length)item.append(button('Xếp hàng theo chương',()=>{
        for(const lesson of chapter)engine.enqueue({...makeTask(lesson),followCompletion:true})
        notice('Đã xếp theo thứ tự chương. AUTO theo dõi trạng thái hoàn thành do LMS trả về.')
      }))
    }
    item.append(button('Thêm vào hàng đợi',() => {engine.enqueue(task);notice('Đã thêm học liệu')}),button('Mở học liệu',() => {
      const checked = lessonTask(task)
      location.assign(checked.url)
    }))
    return item
  }))
  go('BÀI HỌC')
  notice(rows.length+' học liệu')
}
more = button('Tải trang kế',() => getCourses(true))
more.hidden = true
pages.get('KHÓA HỌC').append(button('Tải khóa đã đăng ký',() => getCourses()),courseList,more)
pages.get('BÀI HỌC').append(button('Chọn khóa học',() => go('KHÓA HỌC')),lessonList)
pages.get('TIẾN TRÌNH').append(progress)
const search = node('textarea','lms-in')
search.placeholder = 'Dán câu hỏi và các lựa chọn'
search.setAttribute('aria-label','Nội dung cần tra')
const queryAnswer = node('div','lms-card','Tra cứu trong ngân hàng đã nhập trên máy.')
const ocrFile = node('input','lms-in')
ocrFile.type = 'file'; ocrFile.accept = 'image/*'; ocrFile.setAttribute('aria-label','Chọn ảnh chụp câu hỏi')
pages.get('TRA CỨU').append(search,button('Đọc câu hiện tại',() => {
  const q = readVisible()
  if (q) search.value = [q.stem,...q.choices].join('\n')
  queryAnswer.textContent = q ? 'Đã đọc câu '+q.number : readHint
}),ocrFile,button('OCR ảnh trên máy',async () => {
  const f = ocrFile.files[0]
  if (!f) throw fail('Chọn ảnh chụp màn hình câu hỏi trước.')
  notice('Đang OCR…')
  try {
    const { text } = await ocrImageFile(f)
    const q = questionFromOCR(text)
    if (q) {
      search.value = [q.stem,...q.choices].join('\n')
      queryAnswer.textContent = 'Đã đọc câu '+q.number+' từ ảnh. Tra ngân hàng để xem lời giải.'
    } else {
      search.value = text.slice(0,500)
      queryAnswer.textContent = 'OCR xong nhưng chưa nhận dạng được cấu trúc câu. Kiểm tra nội dung và tra thủ công.'
    }
  } catch (error) {
    throw fail(error.publicMessage || 'OCR thất bại. Kiểm tra kết nối mạng hoặc thử ảnh khác.')
  } finally { notice('Sẵn sàng') }
}),button('Tra ngân hàng',() => {
  const q = questionFromOCR(search.value)
  queryAnswer.textContent = lookup(q ? [q.stem,...q.choices].join('\n') : search.value)?.explanation || 'Chưa có lời giải khớp trong ngân hàng.'
}),queryAnswer)
const speedPage = pages.get('TỐC ĐỘ')
for (const speed of [0.75,1,1.25,1.5]) speedPage.append(button(speed+'×',() => {
  const video = mediaElement()
  if (!video) throw fail('Dùng điều khiển trong trình phát của học liệu này.')
  video.playbackRate = speed
  notice('Tốc độ phát '+video.playbackRate+'×')
}))
const stats = node('div','lms-card'), file = node('input','lms-in')
file.type = 'file'; file.accept = 'application/json,.json'; file.setAttribute('aria-label','Chọn ngân hàng JSON')
pages.get('DỮ LIỆU').append(stats,file,button('Nhập ngân hàng JSON',async () => {
  const f = file.files[0]
  if (!f || f.size > 1000000) throw fail('Chọn tệp JSON tối đa 1 MB.')
  let rows
  try { rows = JSON.parse(await f.text()) } catch { throw fail('JSON không hợp lệ.') }
  if (!Array.isArray(rows) || rows.length > 2000 || !rows.every(r => typeof r?.question === 'string' && r.question.trim() &&
      typeof r.explanation === 'string' && r.explanation.trim() && (r.choices == null || Array.isArray(r.choices) && r.choices.every(c=>typeof c==='string')))) throw fail('Mỗi mục cần question, explanation và choices dạng mảng nếu có.')
  const merged = new Map(bank.map(r=>[bankKey([r.question,...(r.choices || [])].join(' ')),r]))
  for (const {question,explanation,choices} of rows) merged.set(bankKey([question,...(choices || [])].join(' ')),{question,explanation,choices})
  const result = [...merged.values()]
  save('bank',result); bank = result
  notice('Đã nhập ngân hàng')
}),button('Xuất ngân hàng JSON',() => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(bank,null,2)],{type:'application/json'}))
  const link = node('a'); link.href=url; link.download='tool-lms-bank.json'; link.click()
  setTimeout(()=>URL.revokeObjectURL(url),1000)
}),button('Xóa danh mục đã quét',() => {
  catalogRequest?.abort(); courses=[]; lessons=[]; reportedProgress=''; courseId=''
  courseList.replaceChildren(); lessonList.replaceChildren(); more.hidden=true
  notice('Đã xóa bộ nhớ danh mục')
}))
const appearance = pages.get('GIAO DIỆN'), bannerInput = node('input','lms-in')
bannerInput.maxLength = 80; bannerInput.setAttribute('aria-label','Nội dung banner')
const swatches = node('div','lms-sw')
function applyTheme() {
  if (!colors.some(([,c])=>c===theme.color)) theme.color = defaults.color
  ui.style.setProperty('--lms-c',theme.color)
  banner.textContent = String(theme.text || defaults.text).slice(0,80)
  bannerInput.value = banner.textContent
  for (const el of swatches.children) el.classList.toggle('sel',el.dataset.color===theme.color)
  splashToggle.textContent = 'Intro · '+(theme.splash?'Bật':'Tắt')
  rainToggle.textContent = 'Matrix Rain · '+(theme.rain?'Bật':'Tắt')
}
function settings(patch) { theme={...theme,...patch};save('theme',theme);applyTheme() }
for (const [label,color] of colors) {
  const sw = button(label,() => settings({color}))
  sw.style.background = color; sw.style.color='#000'; sw.style.fontSize='9px'; sw.dataset.color=color
  swatches.append(sw)
}
function intro() {
  introCleanup?.()
  const layer=node('div','lms-splash'), box=node('div','lms-sbox')
  layer.style.setProperty('--lms-c',theme.color)
  const message=node('div','lms-sbig show',banner.textContent)
  message.dataset.t=banner.textContent
  box.append(node('pre','lms-slog','LMS//ASSISTANT\nĐang mở bảng học tập…'),message,node('div','lms-ssub','Chạm để tiếp tục'))
  let timer
  if (theme.rain && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const canvas=node('canvas'); canvas.width=Math.min(innerWidth,600);canvas.height=Math.min(innerHeight,900)
    const g=canvas.getContext('2d')
    if (g) {
      const drops=Array.from({length:Math.ceil(canvas.width/16)},()=>Math.random()*-20)
      timer=setInterval(()=>{
        g.fillStyle='rgba(0,0,0,.13)';g.fillRect(0,0,canvas.width,canvas.height);g.fillStyle=theme.color
        drops.forEach((y,i)=>{g.fillText(Math.random()>.5?'1':'0',i*16,y*14); drops[i]=y*14>canvas.height?0:y+1})
      },75)
      layer.append(canvas)
    }
  }
  layer.append(box);root.append(layer)
  const end=setTimeout(()=>introCleanup?.(),1600)
  introCleanup=()=>{clearTimeout(end);clearInterval(timer);layer.remove();introCleanup=null}
  layer.onclick=introCleanup
}
const splashToggle=button('',()=>settings({splash:!theme.splash})), rainToggle=button('',()=>settings({rain:!theme.rain}))
appearance.append(bannerInput,button('Lưu banner',()=>settings({text:bannerInput.value.trim()})),swatches,splashToggle,rainToggle,
  button('Xem thử intro',intro),button('Khôi phục mặc định',()=>settings(defaults)))
function refresh() {
  if (life.signal.aborted) return
  const {status,queue} = engine.state
  const lines=engine.log.map(row=>row.at.slice(11,19)+' '+row.event).join('\n')
  if (lines!==lastLog) {lastLog=lines;logView.textContent=lines;autoLog.textContent=lines}
  const model=JSON.stringify([status,queue,engine.question,engine.answer,readHint,courses.length,lessons.length,reportedProgress,bank.length])
  if (model===lastModel) return
  lastModel=model
  const current=queue[0]
  overview.textContent=[status,current?.course,current?.title].filter(Boolean).join(' · ')
  monitor.textContent=[overview.textContent,engine.question?'Câu '+engine.question.number:readHint,engine.answer?.explanation].filter(Boolean).join('\n')
  progress.textContent='Hàng đợi · '+queue.length+'\n'+queue.map(t=>t.title).join('\n')+
    (reportedProgress?'\nTrạng thái do LMS cung cấp\n'+reportedProgress:'')
  stats.textContent=courses.length+' khóa · '+lessons.length+' học liệu · '+bank.length+' lời giải'
  startButton.disabled=active() || status==='PAUSED' || status==='ERROR'
  pauseButton.disabled=!active()
  resumeButton.disabled=!queue.length || !['PAUSED','STOPPED','ERROR'].includes(status)
  next.disabled=status!=='WAITING_USER'
  toggle.textContent=active()?'Tắt theo dõi':(status==='PAUSED'||status==='ERROR'?'Tiếp tục theo dõi':'Bật theo dõi')
  tab.classList.toggle('auto',active())
}
function place(x,y) {
  Object.assign(ui.style,{right:'auto',left:Math.max(0,Math.min(innerWidth-ui.offsetWidth,x))+'px',
    top:Math.max(0,Math.min(innerHeight-ui.offsetHeight,y))+'px'})
}
function toggleOpen(value) {
  const open=ui.classList.toggle('open',value)
  tab.setAttribute('aria-expanded',String(open))
  if (engine.state.ui.x!=null) place(engine.state.ui.x,engine.state.ui.y)
  engine.setUi({...engine.state.ui,folded:!open})
}
let drag, suppressClick=false
for (const grip of [head,tab]) {
  grip.onpointerdown=e=>{
    if (!e.isPrimary || (grip===head && e.target.closest('button'))) return
    const r=ui.getBoundingClientRect()
    drag={x:e.clientX,y:e.clientY,left:r.left,top:r.top,moved:false};grip.setPointerCapture(e.pointerId)
  }
  grip.onpointermove=e=>{
    if (!drag) return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if (Math.abs(dx)+Math.abs(dy)<5 && !drag.moved) return
    drag.moved=true;place(drag.left+dx,drag.top+dy)
  }
  grip.onlostpointercapture=()=>{
    if (drag?.moved) {
      const r=ui.getBoundingClientRect()
      engine.setUi({x:r.left,y:r.top,folded:!ui.classList.contains('open')})
      suppressClick=grip===tab
    }
    drag=null
  }
}
tab.onclick=()=>{if(suppressClick){suppressClick=false;return}toggleOpen(!ui.classList.contains('open'))}
close.onclick=()=>toggleOpen(false)
back.onclick=()=>{if(historyStack.length>1)historyStack.pop();renderPage()}
listen(window,'lms-menu',()=>toggleOpen(!ui.classList.contains('open')))
listen(window,'resize',()=>{if(engine.state.ui.x!=null)place(engine.state.ui.x,engine.state.ui.y)})
let ticking=false
async function advanceOnCompletion() {
  const task=engine.state.queue[0]
  if(!task?.followCompletion || engine.state.status!=='WAITING_USER' || !currentTask(task) || catalogRequest)return
  if(completionWatch?.task!==task)completionWatch={task,at:0,sawIncomplete:false}
  const watch=completionWatch
  if(Date.now()<watch.at)return
  watch.at=Date.now()+15000
  const [, , , course,, lesson]=new URL(task.url).pathname.split('/')
  let rows
  try{rows=await requestRows('lessons',{course_id:course,use_instance_as_id:'true'})}
  catch{return}
  if(watch!==completionWatch || engine.state.status!=='WAITING_USER' || engine.state.queue[0]!==task || !currentTask(task))return
  const progress=rows.find(r=>String(r.id)===lesson)?.progress
  if(progress===0 || progress==='0')watch.sawIncomplete=true
  if(!watch.sawIncomplete || (progress!==1 && progress!=='1'))return
  const following=engine.state.queue[1]
  if(following && (!studyTab || studyTab.closed)){watch.sawIncomplete=false;notice('LMS đã ghi hoàn thành. Chọn Học liệu kế tiếp trong hàng đợi.');return}
  if(following)openStudyTab(following,true)
  engine.next()
  completionWatch=null
}
async function tick() {
  if (ticking || life.signal.aborted) return
  ticking=true
  try {
    const doc=studyDocument()
    if(doc!==observedStudyDoc){
      detachStudy?.()
      observedStudyDoc=doc
      detachStudy=doc && doc!==document ? watchLessonDocument(doc,tick) : null
    }
    if (lastRoute!==location.pathname) {
      lastRoute=location.pathname
      catalogRequest?.abort();readHint=''
      if (active() && engine.state.queue[0] && !currentTask(engine.state.queue[0])) engine.pause()
    }
    await engine.tick()
    await advanceOnCompletion()
    refresh()
  } finally { ticking=false }
}
function dispose() {
  if (life.signal.aborted) return
  life.abort();detachController();detachStudy?.();catalogRequest?.abort();engine.scheduler.cancel();clearInterval(interval);introCleanup?.();terminateOcr()
  host.remove();delete window.__LMS_LOADED__
}
listen(window,'pagehide',e=>{if(!e.persisted)dispose();else if(active())engine.pause()})
listen(window,'popstate',tick)
listen(window,'hashchange',tick)
if(window.navigation)listen(window.navigation,'currententrychange',tick)
let observedStudyDoc=null,detachStudy=null
const detachController=watchLessonDocument(document,tick,host)
pages.get('LMS//ASSISTANT').append(button('Đóng công cụ',()=>{stop();dispose()}))
window.__LMS_LOADED__ = true
applyTheme();renderPage();refresh()
toggleOpen(!engine.state.ui.folded)
interval=setInterval(tick,1500)
if(theme.splash)intro()

})()
