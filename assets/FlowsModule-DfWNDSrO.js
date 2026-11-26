import{m as Z,a9 as c,bg as p,ac as b,af as R,ag as _,$ as k,ah as F,n as $,a0 as q,E as g,T as xe,a1 as W,c9 as j,aV as Pe,ca as Q,cb as m,a as ee,aj as ye,aa as Le,ab as Ae}from"./index-ZEZQd_CZ.js";import{I as z,l as x,m as H,n as te,b as oe,G as Me,S as Ne}from"./RuntimeHost-_FOyFxlG.js";import{r as Oe}from"./renderInlineComposer-dl2DhBdq.js";function Re(s){return Array.isArray(s)?s:s.results}function E(s){return encodeURIComponent(String(s))}function V(s){return encodeURIComponent(s)}function _e(s){return{id:s.id,uuid:s.uuid,title:s.title,status:s.status,priority:s.priority,due_date:s.due_date,is_completed:s.is_completed}}function He(s={}){const e=[];return s.isCompleted!==void 0&&e.push(`is_completed=${s.isCompleted?"true":"false"}`),s.page!==void 0&&e.push(`page=${encodeURIComponent(s.page.toString())}`),s.pageSize!==void 0&&e.push(`page_size=${encodeURIComponent(s.pageSize.toString())}`),e.length?`?${e.join("&")}`:""}function Be(s={}){const e=[];return s.status!==void 0&&e.push(`status=${encodeURIComponent(s.status)}`),s.type!==void 0&&e.push(`type=${encodeURIComponent(s.type)}`),s.includeArchived!==void 0&&e.push(`includeArchived=${s.includeArchived?"true":"false"}`),e.length?`?${e.join("&")}`:""}class $e{constructor(e){this.http=e}getFlows(){return this.http.get("/flows/").pipe(Z(Re))}getFlow(e){return this.http.get(`/flows/${E(e)}/`)}getFlowTasks(e,t={}){return this.http.get(`/flows/${E(e)}/tasks/${He(t)}`)}createFlowTask(e,t){return this.http.post("/tasks/",{...t,flow_ids:[e]}).pipe(Z(_e))}getFlowFocuses(e,t={}){return this.http.get(`/flows/${E(e)}/focuses/${Be(t)}`)}createFlowFocus(e,t){return this.http.post(`/flows/${E(e)}/focuses/`,t)}patchFlowFocus(e,t){return this.http.patch(`/flow-focuses/${V(e)}/`,t)}activateFlowFocus(e,t={}){return this.http.post(`/flow-focuses/${V(e)}/activate/`,t)}completeFlowFocus(e,t){return this.http.post(`/flow-focuses/${V(e)}/complete/`,t)}getTask(e){return this.http.get(`/tasks/${encodeURIComponent(String(e))}/`)}patchTask(e,t){return this.http.patch(`/tasks/${encodeURIComponent(String(e))}/`,t)}deleteTask(e){return this.http.delete(`/tasks/${encodeURIComponent(String(e))}/`)}createFlow(e){return this.http.post("/flows/",e)}updateFlow(e,t){return this.http.put(`/flows/${E(e)}/`,t)}patchFlow(e,t){return this.http.patch(`/flows/${E(e)}/`,t)}deleteFlow(e){return this.http.delete(`/flows/${E(e)}/`)}}const Ve=[c.Draft,c.Described,c.Active,c.Completed,c.Archived,c.Cancelled],qe=[p.Lowest,p.Low,p.Medium,p.High,p.Highest];function ie(s){var i,r;const e=((i=s.goal)==null?void 0:i.id)??s.goal_id??null,t=K(s.goal),o=ke(s.story,t);return{id:s.id,uuid:s.uuid,title:s.title,description:s.description??"",status:s.status,priority:s.priority,dueDate:je(s.due_date),isCompleted:s.is_completed,goalId:e,goal:t,storyId:((r=s.story)==null?void 0:r.id)??s.story_id??null,story:o}}function G(s){const e={};return s.title!==void 0&&(e.title=s.title.trim()),s.description!==void 0&&(e.description=s.description),s.status!==void 0&&(e.status=s.status,s.isCompleted===void 0&&(e.isCompleted=s.status===c.Completed||s.status===c.Archived)),s.priority!==void 0&&(e.priority=s.priority),s.dueDate!==void 0&&(e.dueDate=s.dueDate),s.isCompleted!==void 0&&(e.isCompleted=s.isCompleted),s.goalId!==void 0&&(e.goalId=s.goalId),s.storyId!==void 0&&(e.storyId=s.storyId),e}function se(s,e){const t={};return e.title.trim()!==s.title&&(t.title=e.title.trim()),e.description!==s.description&&(t.description=e.description),e.status!==s.status&&(t.status=e.status),e.priority!==s.priority&&(t.priority=e.priority),e.dueDate!==s.dueDate&&(t.dueDate=e.dueDate),e.goalId!==s.goalId&&(t.goalId=e.goalId),e.storyId!==s.storyId&&(t.storyId=e.storyId),G(t)}function re(s){return Object.keys(s).length===0}function We(s,e){var t,o;return{...s,...e.title!==void 0?{title:e.title}:{},...e.description!==void 0?{description:e.description}:{},...e.status!==void 0?{status:e.status}:{},...e.priority!==void 0?{priority:e.priority}:{},...e.dueDate!==void 0?{dueDate:e.dueDate}:{},...e.isCompleted!==void 0?{isCompleted:e.isCompleted}:{},...e.goalId!==void 0?{goalId:e.goalId,goal:e.goalId===((t=s.goal)==null?void 0:t.id)?s.goal:null}:{},...e.storyId!==void 0?{storyId:e.storyId,story:e.storyId===((o=s.story)==null?void 0:o.id)?s.story:null}:{}}}function ne(s,e){var i;const t=(e==null?void 0:e.id)??null,o=t!==null&&((i=s.story)==null?void 0:i.goalId)!==void 0?s.story.goalId===t:!1;return{...s,goal:e,goalId:t,story:o?s.story:null,storyId:o?s.storyId:null}}function ae(s,e){if(!e)return{...s,story:null,storyId:null};const t=e.goal??s.goal,o=e.goalId??(t==null?void 0:t.id)??s.goalId;return{...s,story:e,storyId:e.id,goal:(t==null?void 0:t.id)===o?t:null,goalId:o??null}}function K(s){return s?{id:s.id,uuid:s.uuid,title:s.title,status:s.status}:null}function ke(s,e=null){var o;if(!s)return null;const t=K(s.goal)??e;return{id:s.id,uuid:s.uuid,title:s.title,status:s.status,goalId:((o=s.goal)==null?void 0:o.id)??s.goal_id??(t==null?void 0:t.id)??null,goal:t}}function je(s){return s?s instanceof Date?Number.isNaN(s.getTime())?null:s.toISOString().slice(0,10):s.slice(0,10):null}function le(s){return s!==null}class Ue{constructor(e){this.deps=e,this.searchGoals=async t=>{const o=await b(this.deps.goalsApi.searchGoalsForPicker({search:t.query,page:t.page,pageSize:t.pageSize}));return{items:o.results.map(i=>K(i)).filter(le),nextPage:o.next?t.page+1:null}},this.searchStories=async t=>{const o=await b(this.deps.storiesApi.fetchStories({search:t.query,page:t.page,pageSize:t.pageSize,...t.goalId!==null?{goal:t.goalId}:{}}));return{items:o.results.map(i=>ke(i)).filter(le),nextPage:o.next?t.page+1:null}}}}function Ce(s){const e={};return s.title!==void 0&&(e.title=s.title),s.description!==void 0&&(e.description=s.description),s.status!==void 0&&(e.status=s.status),s.priority!==void 0&&(e.priority=s.priority),s.dueDate!==void 0&&(e.due_date=s.dueDate),s.isCompleted!==void 0&&(e.is_completed=s.isCompleted),s.goalId!==void 0&&(e.goal_id=s.goalId),s.storyId!==void 0&&(e.story_id=s.storyId),e}const Ye={title:"Discard unsaved changes?",message:"You have unsaved changes. If you close now, your edits will be lost.",keepEditing:"Keep editing",discard:"Discard",saveChanges:"Save changes"};function Ge(s={}){const e={...Ye,...s};return new Promise(t=>{let o=!1;const i=u=>{o||(o=!0,t(u))},{overlay:r,container:n,body:a,footer:l}=R(e.title,{onClose:()=>{i("keep-editing"),r.remove()},intent:"confirm",zIndex:280}),d=document.createElement("p");d.className="text-sm leading-relaxed text-secondary-foreground",d.id=`task-unsaved-message-${Math.random().toString(36).slice(2,9)}`,d.textContent=e.message,n.setAttribute("aria-describedby",d.id),a.appendChild(d);const h=_({variant:"confirm"});h.append(k({text:e.saveChanges,tone:"secondary",size:"md",className:`${F("default")} md:mr-auto`,onClick:()=>{i("save-and-close"),r.remove()}}),k({text:e.keepEditing,tone:"text",size:"md",className:F("wide"),onClick:()=>{i("keep-editing"),r.remove()}}),k({text:e.discard,tone:"destructive",size:"md",className:F("medium"),onClick:()=>{i("discard"),r.remove()}})),l.appendChild(h)})}const de="task-edit-modal-styles",Ke=`
.task-edit-modal-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 4px;
}

.task-edit-modal-header-actions {
  position: absolute;
  right: 12px;
  top: 12px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.task-edit-modal-header-button {
  height: 36px;
  width: 36px;
}

.task-edit-modal-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.task-edit-modal-input,
.task-edit-modal-textarea {
  width: 100%;
  border: 1px solid var(--border-default);
  border-radius: 10px;
  background: var(--surface-base);
  color: var(--text-primary);
  font: inherit;
  font-size: 16px;
  line-height: 1.45;
  outline: none;
  transition: border-color 140ms ease, box-shadow 140ms ease;
}

.task-edit-modal-input {
  min-height: 42px;
  padding: 9px 12px;
}

.task-edit-modal-textarea {
  min-height: 110px;
  max-height: 260px;
  padding: 10px 12px;
  resize: vertical;
}

.task-edit-modal-input:focus,
.task-edit-modal-textarea:focus {
  border-color: var(--border-strong);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--text-muted) 22%, transparent);
}

.task-edit-modal-input:disabled,
.task-edit-modal-textarea:disabled {
  background: var(--surface-hover);
  color: var(--text-muted);
  cursor: not-allowed;
}

.task-edit-modal-message {
  border-radius: 10px;
  background: var(--status-danger-subtle);
  color: var(--status-danger-foreground);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.45;
  padding: 10px 12px;
}

.task-edit-modal-relation-control {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 8px;
  align-items: center;
}

.task-edit-modal-relation-clear {
  height: 42px;
  width: 42px;
}

@media (min-width: 768px) {
  .task-edit-modal-input,
  .task-edit-modal-textarea {
    font-size: 14px;
  }
}

@media (max-width: 640px) {
  .task-edit-modal-grid {
    grid-template-columns: 1fr;
  }
}
`;function Xe(){if(document.getElementById(de))return;const s=document.createElement("style");s.id=de,s.textContent=Ke,document.head.appendChild(s)}const Je={description:!0,status:!0,priority:!0,dueDate:!0,goal:!0,story:!0,delete:!0},ce={title:"Edit task",titleField:"Title",description:"Description",status:"Status",priority:"Priority",dueDate:"Due date",goal:"Goal",story:"Story",goalPlaceholder:"Select goal",storyPlaceholder:"Select story",goalSearchPlaceholder:"Search goals...",storySearchPlaceholder:"Search stories...",clearRelation:"Clear",clearSearch:"Clear search",loadingOptions:"Loading...",goalEmpty:"No goals found",storyEmpty:"No stories found",goalHint:"Search for a goal",storyHint:"Search for a story",relationSearchError:"Could not load options.",cancel:"Cancel",save:"Save",saving:"Saving...",loading:"Loading task...",loadError:"Could not load task.",saveError:"Could not save task.",deleteTask:"Delete task",deleting:"Deleting...",deleteError:"Could not delete task.",deleteConfirm:'Delete "{title}" permanently? This action cannot be undone.',actionsLabel:"Task actions",titleRequired:"Title is required",closeLabel:"Close",getStatusLabel:he,getPriorityLabel:he,unsaved:{title:"Discard unsaved changes?",message:"You have unsaved changes. If you close now, your edits will be lost.",keepEditing:"Keep editing",discard:"Discard",saveChanges:"Save changes"}};class ue{constructor(e){var t;this.options=e,this.overlay=null,this.body=null,this.footer=null,this.saveButton=null,this.actionMenu=null,this.dropdowns=[],this.loading=!1,this.loadFailed=!1,this.saving=!1,this.deleting=!1,this.saveFailed=!1,this.deleteFailed=!1,this.titleError=null,this.closed=!1,this.original={...e.task},this.draft={...e.task},this.labels={...ce,...e.labels,unsaved:{...ce.unsaved,...((t=e.labels)==null?void 0:t.unsaved)??{}}},this.capabilities={...Je,...e.capabilities??{}}}show(){Xe();const{overlay:e,body:t,footer:o,container:i}=R(this.labels.title,{onClose:()=>{this.requestClose()},intent:"form",hideCloseButton:!0});this.overlay=e,this.body=t,this.footer=o,this.mountHeaderActions(i),i.addEventListener("keydown",r=>{if(r.stopPropagation(),r.key==="Enter"){const n=r.target;if(n instanceof HTMLTextAreaElement||n instanceof HTMLButtonElement)return;r.preventDefault(),this.save()}}),this.render(),this.options.port.loadTask&&this.loadFullTask()}close(e={saved:!1,task:null}){var t,o,i;this.closed||(this.closed=!0,this.destroyDropdowns(),this.destroyActionMenu(),(t=this.overlay)==null||t.remove(),this.overlay=null,(i=(o=this.options).onClose)==null||i.call(o,e))}async loadFullTask(){var e,t;this.loading=!0,this.loadFailed=!1,this.render();try{const o=await((t=(e=this.options.port).loadTask)==null?void 0:t.call(e));if(!o||this.closed)return;this.original={...o},this.draft={...o}}catch{this.loadFailed=!0}finally{this.loading=!1,this.render()}}render(){!this.body||!this.footer||(this.destroyDropdowns(),this.body.replaceChildren(this.renderBody()),this.footer.replaceChildren(this.renderFooter()))}mountHeaderActions(e){const t=document.createElement("div");if(t.className="task-edit-modal-header-actions",this.canDeleteTask()){const o=$({icon:"ellipsis-vertical",ariaLabel:this.labels.actionsLabel,title:this.labels.actionsLabel,size:"sm",tone:"text",className:"task-edit-modal-header-button"});o.setAttribute("aria-expanded","false");const i=q({elevated:!0,className:"absolute left-0 top-0 z-40 hidden min-w-[190px] overflow-hidden"});i.setAttribute("role","menu"),i.addEventListener("mousedown",a=>{a.stopPropagation()});const r=g("trash",{size:14,strokeWidth:1.8});r.classList.add("shrink-0","text-destructive-emphasis"),r.setAttribute("aria-hidden","true");const n=xe({label:this.deleting?this.labels.deleting:this.labels.deleteTask,leading:r,tone:"danger",disabled:this.deleting,onClick:a=>{var l;a.stopPropagation(),(l=this.actionMenu)==null||l.close(),this.deleteTask()}});n.setAttribute("role","menuitem"),n.setAttribute("data-task-edit-delete","true"),n.addEventListener("mousedown",a=>{a.stopPropagation()}),i.appendChild(n),this.actionMenu=new W({container:o,panel:i,positioning:"viewport",portalTarget:this.overlay??void 0,onOpenChange:a=>{o.setAttribute("aria-expanded",a?"true":"false")}}),this.actionMenu.mount(),o.addEventListener("click",a=>{var l,d;if(a.stopPropagation(),(l=this.actionMenu)!=null&&l.isOpen()){this.actionMenu.close();return}(d=this.actionMenu)==null||d.openAt({anchor:o,placement:"bottom-end",fallbackPlacements:["top-end","bottom-start","top-start"],gap:8,margin:12,lockPlacementAfterOpen:!0})}),t.appendChild(o)}t.appendChild($({icon:"x-mark",ariaLabel:this.labels.closeLabel,title:this.labels.closeLabel,size:"sm",tone:"text",className:"task-edit-modal-header-button",onClick:()=>{this.requestClose()}})),e.appendChild(t)}renderBody(){const e=document.createElement("div");if(e.className="task-edit-modal-form",this.loading)return e.appendChild(this.renderMessage(this.labels.loading)),e;if(this.loadFailed)return e.appendChild(this.renderMessage(this.labels.loadError)),e;const t=new z({value:this.draft.title,className:"task-edit-modal-input",disabled:this.isInteractionLocked(),onInput:r=>{this.draft.title=r,this.titleError=null}}).createElement();if(e.appendChild(x({label:this.labels.titleField,control:t,required:!0,error:this.titleError??void 0}).element),this.capabilities.description){const r=document.createElement("textarea");r.className="task-edit-modal-textarea",r.value=this.draft.description,r.disabled=this.isInteractionLocked(),r.addEventListener("input",()=>{this.draft.description=r.value}),e.appendChild(x({label:this.labels.description,control:r}).element)}const o=document.createElement("div");o.className="task-edit-modal-grid",this.capabilities.status&&o.appendChild(this.renderStatusField()),this.capabilities.priority&&o.appendChild(this.renderPriorityField()),this.capabilities.dueDate&&o.appendChild(this.renderDueDateField()),o.children.length>0&&e.appendChild(o);const i=document.createElement("div");return i.className="task-edit-modal-grid",this.capabilities.goal&&this.options.port.searchGoals&&i.appendChild(this.renderGoalField()),this.capabilities.story&&this.options.port.searchStories&&i.appendChild(this.renderStoryField()),i.children.length>0&&e.appendChild(i),this.saveFailed&&e.appendChild(this.renderMessage(this.labels.saveError)),this.deleteFailed&&e.appendChild(this.renderMessage(this.labels.deleteError)),e}renderFooter(){const e=_({variant:"form"});return e.append(k({text:this.labels.cancel,tone:"text",size:"md",className:F("default"),disabled:this.isInteractionLocked(),onClick:()=>{this.requestClose()}})),this.saveButton=k({text:this.labels.save,tone:"primary",size:"md",className:F("default"),disabled:this.loading||this.loadFailed||this.isInteractionLocked(),onClick:()=>{this.save()}}),this.saving&&j(this.saveButton,!0,{text:this.labels.saving}),e.append(this.saveButton),e}renderStatusField(){const e=new H({value:this.draft.status,placeholder:this.labels.status,items:[...Ve],getKey:t=>t,getLabel:t=>this.labels.getStatusLabel(t),onSelect:t=>{this.draft.status=t},disabled:this.isInteractionLocked(),ariaLabel:this.labels.status,portalTarget:this.overlay??void 0});return this.dropdowns.push(e),x({label:this.labels.status,control:e.element}).element}renderPriorityField(){const e=new H({value:this.draft.priority,placeholder:this.labels.priority,items:[...qe],getKey:t=>t,getLabel:t=>this.labels.getPriorityLabel(t),onSelect:t=>{this.draft.priority=t},disabled:this.isInteractionLocked(),ariaLabel:this.labels.priority,portalTarget:this.overlay??void 0});return this.dropdowns.push(e),x({label:this.labels.priority,control:e.element}).element}renderDueDateField(){const e=new z({value:this.draft.dueDate??"",type:"date",className:"task-edit-modal-input",disabled:this.isInteractionLocked(),onInput:t=>{this.draft.dueDate=t||null}}).createElement();return x({label:this.labels.dueDate,control:e}).element}renderGoalField(){const e=new te({value:this.draft.goal,placeholder:this.labels.goalPlaceholder,searchPlaceholder:this.labels.goalSearchPlaceholder,clearSearchLabel:this.labels.clearSearch,loadingLabel:this.labels.loadingOptions,emptyLabel:this.labels.goalEmpty,hintLabel:this.labels.goalHint,errorFallbackLabel:this.labels.relationSearchError,getKey:t=>String(t.id),getLabel:t=>t.title,onSelect:t=>{this.draft=ne(this.draft,t),this.render()},loadPage:async(t,o,i)=>{const r=await this.options.port.searchGoals({query:t,page:o,pageSize:i});return{items:r.items,hasMore:r.nextPage!==null}},disabled:this.isInteractionLocked(),ariaLabel:this.labels.goal,portalTarget:this.overlay??void 0});return this.dropdowns.push(e),this.renderRelationField({label:this.labels.goal,control:e.element,selected:this.draft.goal!==null,onClear:()=>{this.draft=ne(this.draft,null),this.render()}})}renderStoryField(){const e=new te({value:this.draft.story,placeholder:this.labels.storyPlaceholder,searchPlaceholder:this.labels.storySearchPlaceholder,clearSearchLabel:this.labels.clearSearch,loadingLabel:this.labels.loadingOptions,emptyLabel:this.labels.storyEmpty,hintLabel:this.labels.storyHint,errorFallbackLabel:this.labels.relationSearchError,getKey:t=>String(t.id),getLabel:t=>t.title,onSelect:t=>{this.draft=ae(this.draft,t),this.render()},loadPage:async(t,o,i)=>{const r=await this.options.port.searchStories({query:t,page:o,pageSize:i,goalId:this.draft.goalId});return{items:r.items,hasMore:r.nextPage!==null}},disabled:this.isInteractionLocked(),ariaLabel:this.labels.story,portalTarget:this.overlay??void 0});return this.dropdowns.push(e),this.renderRelationField({label:this.labels.story,control:e.element,selected:this.draft.story!==null,onClear:()=>{this.draft=ae(this.draft,null),this.render()}})}renderRelationField(e){const t=document.createElement("div");t.className="task-edit-modal-relation-control",t.appendChild(e.control);const o=$({icon:"x-mark",ariaLabel:this.labels.clearRelation,size:"sm",tone:"text",className:"task-edit-modal-relation-clear",disabled:this.isInteractionLocked()||!e.selected,onClick:e.onClear});return t.appendChild(o),x({label:e.label,control:t}).element}async requestClose(){if(this.deleting)return;if(!this.hasUnsavedChanges()){this.close();return}const e=await Ge(this.labels.unsaved);if(e==="discard"){this.close();return}e==="save-and-close"&&await this.save()}async deleteTask(){if(!(this.loading||this.saving||this.deleting||this.loadFailed||!this.canDeleteTask()||!window.confirm(Ze(this.labels.deleteConfirm,this.original)))){this.deleting=!0,this.deleteFailed=!1,this.render();try{if(await this.options.port.deleteTask(),this.closed)return;this.close({saved:!1,task:null})}catch{this.deleting=!1,this.deleteFailed=!0,this.render()}}}async save(){if(this.loading||this.saving||this.deleting||this.loadFailed)return;if(this.draft.title.trim().length===0){this.titleError=this.labels.titleRequired,this.render();return}const e=se(this.original,this.draft);if(re(e)){this.close({saved:!1,task:this.original});return}this.saving=!0,this.saveFailed=!1,this.render();try{const t=await this.options.port.saveTaskPatch(e);if(this.closed)return;const o=t??We(this.original,e);this.close({saved:!0,task:o})}catch{this.saving=!1,this.saveFailed=!0,this.render()}}hasUnsavedChanges(){return!re(se(this.original,this.draft))}canDeleteTask(){return this.capabilities.delete&&!!this.options.port.deleteTask}isInteractionLocked(){return this.saving||this.deleting}renderMessage(e){const t=document.createElement("div");return t.className="task-edit-modal-message",t.textContent=e,t}destroyDropdowns(){this.dropdowns.splice(0).forEach(e=>e.destroy())}destroyActionMenu(){var e;(e=this.actionMenu)==null||e.unmount(),this.actionMenu=null}}function he(s){return s.split(/[_-]/).filter(Boolean).map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" ")}function Ze(s,e){return s.replace("{title}",e.title)}const Fe=1024;function Ee(s,e){const t=U(s),o=U(e);return t!==null||o!==null?(t??pe(s))-(o??pe(e))||s.title.localeCompare(e.title)||s.id-e.id:s.title.localeCompare(e.title)||s.id-e.id}function Qe(s,e,t){const o=s.find(a=>a.flow.id===e);if(!o)return[];const i=s.filter(a=>a.flow.id!==e),r=Math.max(0,Math.min(t,i.length)),n=[...i];return n.splice(r,0,o),n.map((a,l)=>({column:a,pos:(l+1)*Fe})).filter(({column:a,pos:l})=>U(a.flow)!==l)}function M(s,e,t){var a,l;const o=et(s,e,t),i=s.findIndex(d=>d.flow.id===e);if(i<0)return!0;const r=i>0?s[i-1]:null,n=i<s.length-1?s[i+1]:null;return((r==null?void 0:r.flow.id)??null)!==(((a=o.previous)==null?void 0:a.flow.id)??null)||((n==null?void 0:n.flow.id)??null)!==(((l=o.next)==null?void 0:l.flow.id)??null)}function et(s,e,t){const o=s.filter(r=>r.flow.id!==e),i=Math.max(0,Math.min(t,o.length));return{previous:i>0?o[i-1]:null,next:i<o.length?o[i]:null}}function U(s){const e=De(s.meta),t=e==null?void 0:e.pos;if(typeof t=="number"&&Number.isFinite(t))return t;if(typeof t=="string"&&t.trim()){const o=Number(t);return Number.isFinite(o)?o:null}return null}function Te(s,e){return{...De(s)??{},pos:e}}function pe(s){return s.id*Fe}function De(s){return s&&typeof s=="object"&&!Array.isArray(s)?s:null}const tt=50,fe={description:"",status:c.Described,priority:p.Medium,is_standalone:!0},Ie=new Set([c.Archived,c.Cancelled,c.Completed]),ot={columns:[],status:"idle",error:null};function it(s){return[...s].sort(Ee)}class st{constructor(e){this.api=e,this.stateSubject=new Pe(ot),this.state$=this.stateSubject.asObservable(),this.loadVersion=0,this.reorderVersion=0,this.flowPatchVersions=new Map}get snapshot(){return this.stateSubject.value}destroy(){this.loadVersion+=1,this.stateSubject.complete()}async load(){const e=++this.loadVersion;this.patchState({status:"loading",error:null});try{const t=it(await b(this.api.getFlows()));if(e!==this.loadVersion)return;this.patchState({columns:t.map(me),status:"ready",error:null}),await Promise.all(t.map(o=>this.loadColumnTasks(o,e)))}catch{if(e!==this.loadVersion)return;this.patchState({status:"error",error:"flows.errors.load"})}}async patchFlow(e,t){const o=this.snapshot.columns.find(r=>r.flow.id===e)??null,i=(this.flowPatchVersions.get(e)??0)+1;this.flowPatchVersions.set(e,i),o&&this.replaceFlow(nt(o.flow,t));try{const r=await b(this.api.patchFlow(e,t));this.flowPatchVersions.get(e)===i&&this.replaceFlow(r)}catch(r){throw o&&this.flowPatchVersions.get(e)===i&&this.replaceFlow(o.flow),r}}async createFlow(e){const t=await b(this.api.createFlow(e)),o=this.loadVersion;this.patchState({columns:N([...this.snapshot.columns,me(t)])}),await this.loadColumnTasks(t,o)}async createFlowTask(e,t){const o=rt(t);if(!o)return;const i=await b(this.api.createFlowTask(e,o)),r=this.snapshot.columns.find(n=>n.flow.id===e);if(r){if(!Y(i)){this.patchColumn(e,{taskStatus:"ready",taskError:null});return}this.patchColumn(e,{tasks:lt(r.tasks,i),taskStatus:"ready",taskError:null,openTaskCount:r.openTaskCount+1})}}async loadFlowTask(e,t){if(!this.snapshot.columns.some(i=>i.flow.id===e))throw new Error("Flow column is not loaded.");const o=await b(this.api.getTask(t));return ie(o)}async patchFlowTask(e,t,o){const i=G(o),r=this.snapshot.columns,n=r.find(a=>a.flow.id===e);n&&this.patchColumn(e,ht(n,t,i));try{const a=await b(this.api.patchTask(t,Ce(i))),l=ie(a),d=this.snapshot.columns.find(h=>h.flow.id===e);return d&&this.patchColumn(e,pt(d,l)),l}catch(a){throw this.patchState({columns:r}),a}}async deleteFlowTask(e,t){const o=this.snapshot.columns,i=o.find(r=>r.flow.id===e);i&&this.patchColumn(e,X(i,t));try{if(!this.api.deleteTask)throw new Error("Task delete port is not available.");await b(this.api.deleteTask(t))}catch(r){throw this.patchState({columns:o}),r}}async createFlowFocus(e,t){const o=await b(this.api.createFlowFocus(e,t));return this.replaceFlowFocus(e,o),o}async createCurrentFlowFocus(e,t){const o=await this.createFlowFocus(e,{...t,status:Q.Candidate});await this.activateFlowFocus(e,o.id,{replaceActive:!0,startDate:t.startDate??null})}async patchFlowFocus(e,t,o){const i=await b(this.api.patchFlowFocus(t,o));this.replaceFlowFocus(e,i)}async activateFlowFocus(e,t,o={}){const i=await b(this.api.activateFlowFocus(t,o));this.replaceFlowFocus(e,i)}async completeFlowFocus(e,t,o){const i=await b(this.api.completeFlowFocus(t,o));this.replaceFlowFocus(e,i)}async reorderFlowColumns(e,t){const o=Qe(this.snapshot.columns,e,t);if(o.length===0)return;const i=++this.reorderVersion,r=this.snapshot.columns;this.patchState({columns:at(this.snapshot.columns,o)});try{const n=await Promise.all(o.map(({column:l,pos:d})=>b(this.api.patchFlow(l.flow.id,{meta:Te(l.flow.meta,d)}))));if(i!==this.reorderVersion)return;const a=new Map(n.map(l=>[l.id,l]));this.patchState({columns:N(this.snapshot.columns.map(l=>{const d=a.get(l.flow.id);return d?{...l,flow:d}:l}))})}catch(n){throw i===this.reorderVersion&&this.patchState({columns:r}),n}}async deleteFlow(e){await b(this.api.deleteFlow(e)),this.patchState({columns:this.snapshot.columns.filter(t=>t.flow.id!==e)})}async loadColumnTasks(e,t){try{const o=await b(this.api.getFlowTasks(e.id,{isCompleted:!1,page:1,pageSize:tt}));if(t!==this.loadVersion)return;const i=o.results.filter(Y);this.patchColumn(e.id,{tasks:i,taskStatus:"ready",taskError:null,openTaskCount:ut(o,i.length)})}catch{if(t!==this.loadVersion)return;this.patchColumn(e.id,{taskStatus:"error",taskError:"flows.tasks.errors.load"})}}patchColumn(e,t){this.patchState({columns:this.snapshot.columns.map(o=>o.flow.id===e?{...o,...t}:o)})}replaceFlow(e){this.patchState({columns:N(this.snapshot.columns.map(t=>t.flow.id===e.id?{...t,flow:e}:t))})}replaceFlowFocus(e,t){this.patchState({columns:this.snapshot.columns.map(o=>{var r;if(o.flow.id!==e)return o;const i=t.status===Q.Active&&t.isPrimary?t:((r=o.flow.currentFocus)==null?void 0:r.id)===t.id?null:o.flow.currentFocus??null;return{...o,flow:{...o.flow,currentFocus:i}}})})}patchState(e){this.stateSubject.next({...this.snapshot,...e})}}function rt(s){var o;if(typeof s=="string"){const i=s.trim();return i?{title:i,...fe}:null}const e=G(s),t=(o=e.title)==null?void 0:o.trim();return t?{...fe,...Ce(e),title:t}:null}function N(s){return[...s].sort((e,t)=>Ee(e.flow,t.flow))}function nt(s,e){return{...s,...e}}function at(s,e){const t=new Map(e.map(({column:o,pos:i})=>[o.flow.id,i]));return N(s.map(o=>{const i=t.get(o.flow.id);return i===void 0?o:{...o,flow:{...o.flow,meta:Te(o.flow.meta,i)}}}))}function lt(s,e){return s.some(t=>t.id===e.id)?s:[...s,e]}function dt(s){return String(s.uuid??s.id)}function T(s,e){return dt(s)===String(e)||String(s.id)===String(e)}function Y(s){return!s.is_completed&&!Ie.has(s.status)}function ct(s){return!s.isCompleted&&!Ie.has(s.status)}function ut(s,e){const t=s.results.length-e;return Math.max(0,s.count-t)}function ht(s,e,t){const o=s.tasks.find(r=>T(r,e));if(!o)return{};const i=ft(o,t);return Y(i)?{tasks:s.tasks.map(r=>T(r,e)?i:r)}:X(s,e)}function pt(s,e){const t=e.uuid??e.id,o=s.tasks.some(r=>T(r,t));if(!ct(e))return X(s,t);const i=mt(e);return{tasks:o?s.tasks.map(r=>T(r,t)?i:r):[...s.tasks,i],openTaskCount:o?s.openTaskCount:s.openTaskCount+1}}function X(s,e){const t=s.tasks.some(o=>T(o,e));return{tasks:s.tasks.filter(o=>!T(o,e)),openTaskCount:t?Math.max(0,s.openTaskCount-1):s.openTaskCount}}function ft(s,e){return{...s,...e.title!==void 0?{title:e.title}:{},...e.status!==void 0?{status:e.status}:{},...e.priority!==void 0?{priority:e.priority}:{},...e.dueDate!==void 0?{due_date:e.dueDate}:{},...e.isCompleted!==void 0?{is_completed:e.isCompleted}:{}}}function mt(s){return{id:s.id,uuid:s.uuid,title:s.title,status:s.status,priority:s.priority,due_date:s.dueDate,is_completed:s.isCompleted}}function me(s){return{flow:s,tasks:[],taskStatus:"loading",taskError:null,openTaskCount:0}}const S=["indigo","violet","fuchsia","rose","orange","amber","lime","emerald","teal","cyan","blue","slate"],O=["book-open","heart","code-brackets","command-line","computer-desktop","academic-cap","notebook","book-closed","brain","paw","lotus","plant","dumbbell","cooking-pot","currency-dollar","folder","plane","car","health","popcorn","bar-chart"],J=[p.Lowest,p.Low,p.Medium,p.High,p.Highest],wt=new Set(O),gt=new Set(S),bt=new Set(J);function D(){return"slate"}function I(){return"folder"}function y(s){var l;const e=B((l=B(s.meta))==null?void 0:l.presentation),t=e==null?void 0:e.icon,o=e==null?void 0:e.color,i=e==null?void 0:e.timeProfile,r=e==null?void 0:e.priority,n=e==null?void 0:e.collapsed,a=e==null?void 0:e.hidden;return{icon:typeof t=="string"&&wt.has(t)?t:null,color:typeof o=="string"&&gt.has(o)?o:null,timeProfile:typeof i=="string"&&i.trim()?i.trim():null,priority:typeof r=="string"&&bt.has(r)?r:null,collapsed:typeof n=="boolean"?n:null,hidden:typeof a=="boolean"?a:null}}function A(s,e){const t={...B(s)??{}},o={...B(t.presentation)??{},icon:e.icon,color:e.color,timeProfile:e.timeProfile,priority:e.priority,collapsed:e.collapsed,hidden:e.hidden};return delete o.riskLevel,t.presentation=o,t}function B(s){return s&&typeof s=="object"&&!Array.isArray(s)?s:null}class vt{constructor(e){this.renderer=e,this.keys=null,this.collapsedElement=null,this.headerElement=null,this.focusElement=null,this.element=document.createElement("section"),this.expandedElement=document.createElement("div"),this.expandedElement.className="flows-column-expanded",this.taskListElement=document.createElement("div"),this.taskListElement.className="flows-column-task-list",this.expandedElement.appendChild(this.taskListElement),this.element.appendChild(this.expandedElement)}update(e){var o,i,r,n;const t=this.renderer.getKeys(e);this.element.className=`flows-column${this.renderer.isCollapsed(e)?" is-collapsed":""}`,this.element.dataset.flowId=String(e.flow.id),this.element.dataset.flowColumnDraggable="true",((o=this.keys)==null?void 0:o.collapsed)!==t.collapsed&&this.updateCollapsed(e),((i=this.keys)==null?void 0:i.header)!==t.header&&this.updateHeader(e),((r=this.keys)==null?void 0:r.focus)!==t.focus&&this.updateFocus(e),((n=this.keys)==null?void 0:n.tasks)!==t.tasks&&this.updateTasks(e),this.keys=t}destroy(){this.element.remove(),this.keys=null,this.collapsedElement=null,this.headerElement=null,this.focusElement=null}updateCollapsed(e){const t=this.renderer.renderCollapsed(e);this.collapsedElement?this.collapsedElement.replaceWith(t):this.element.insertBefore(t,this.expandedElement),this.collapsedElement=t}updateHeader(e){const t=this.renderer.renderHeader(e);this.headerElement?this.headerElement.replaceWith(t):this.expandedElement.insertBefore(t,this.taskListElement),this.headerElement=t}updateFocus(e){const t=this.renderer.renderFocus(e);this.focusElement?this.focusElement.replaceWith(t):this.expandedElement.insertBefore(t,this.taskListElement),this.focusElement=t}updateTasks(e){this.taskListElement.replaceChildren(),this.renderer.renderTasksInto(this.taskListElement,e)}}const xt=4,we=44,ge=18;function yt(s){return s.view??window}function kt(s){return!s||s.closest(".flows-column-collapsed")?!1:!!s.closest('[data-flow-drag-ignore="true"], button, input, textarea, select')}class Ct{constructor(e){this.options=e,this.pending=null,this.active=null,this.eventWindow=null,this.suppressNextClick=!1,this.mounted=!1,this.handleClick=t=>{this.suppressNextClick&&(this.suppressNextClick=!1,t.preventDefault(),t.stopPropagation())},this.handlePointerDown=t=>{if(t.button!==0||t.isPrimary===!1)return;const o=t.target,i=o==null?void 0:o.closest('[data-flow-column-draggable="true"]');if(!i||!this.options.root.contains(i)||kt(o))return;const r=Number(i.dataset.flowId),n=this.options.getState();!n||!Number.isFinite(r)||n.columns.some(a=>a.flow.id===r)&&(this.pending={pointerId:t.pointerId,startX:t.clientX,startY:t.clientY,sourceColumnElement:i,flowId:r},this.addWindowListeners(yt(t)))},this.handlePointerMove=t=>{const o=this.pending;if(!o||t.pointerId!==o.pointerId)return;if(!this.active){const r=t.clientX-o.startX,n=t.clientY-o.startY;if(Math.hypot(r,n)<xt)return;this.startDrag(o,t)}const i=this.active;i&&(t.preventDefault(),this.movePreview(i,t.clientX,t.clientY),this.updateDropTarget(i,t.clientX),this.autoScroll(t.clientX))},this.handlePointerUp=t=>{this.pending&&t.pointerId!==this.pending.pointerId||(this.removeWindowListeners(),this.pending=null,this.finishActiveDrag(!0))},this.handlePointerCancel=t=>{this.pending&&t.pointerId!==this.pending.pointerId||this.cancelDrag()},this.handleWindowBlur=()=>{this.cancelDrag()}}mount(){this.mounted||(this.mounted=!0,this.options.root.addEventListener("pointerdown",this.handlePointerDown,!0),this.options.root.addEventListener("click",this.handleClick,!0))}unmount(){this.mounted&&(this.mounted=!1,this.cancelDrag(),this.options.root.removeEventListener("pointerdown",this.handlePointerDown,!0),this.options.root.removeEventListener("click",this.handleClick,!0))}cancelDrag(){this.removeWindowListeners(),this.pending=null,this.finishActiveDrag(!1)}startDrag(e,t){const o=e.sourceColumnElement.getBoundingClientRect(),i=e.sourceColumnElement.cloneNode(!0);i.classList.add("flows-column-drag-preview"),i.style.width=`${o.width}px`,i.style.height=`${o.height}px`,i.style.left=`${o.left}px`,i.style.top=`${o.top}px`;const r=document.createElement("div");r.className="flows-column-drag-placeholder",r.style.width=`${o.width}px`,r.style.flexBasis=`${o.width}px`,r.style.height=`${o.height}px`,e.sourceColumnElement.classList.add("is-dragging"),document.body.append(i),this.active={...e,offsetX:t.clientX-o.left,offsetY:t.clientY-o.top,preview:i,placeholder:r,insertionIndex:null},this.options.root.classList.add("is-flow-column-dragging"),this.movePreview(this.active,t.clientX,t.clientY),this.updateDropTarget(this.active,t.clientX)}movePreview(e,t,o){e.preview.style.left=`${t-e.offsetX}px`,e.preview.style.top=`${o-e.offsetY}px`}updateDropTarget(e,t){const o=this.resolveInsertionIndex(e.flowId,t);if(e.insertionIndex=o,!this.hasActiveTargetChanged(e)){e.placeholder.remove();return}this.placePlaceholder(e,o)}hasActiveTargetChanged(e){const t=this.options.getState();return!!(t&&e.insertionIndex!==null&&M(t.columns,e.flowId,e.insertionIndex))}resolveInsertionIndex(e,t){const o=Array.from(this.options.root.querySelectorAll('[data-flow-column-draggable="true"]')).filter(r=>Number(r.dataset.flowId)!==e),i=o.findIndex(r=>{const n=r.getBoundingClientRect();return t<n.left+n.width/2});return i>=0?i:o.length}placePlaceholder(e,t){const o=this.options.root.querySelector('[data-flow-board="true"]');if(!o)return;const i=Array.from(o.querySelectorAll('[data-flow-column-draggable="true"]')).filter(r=>Number(r.dataset.flowId)!==e.flowId);o.insertBefore(e.placeholder,i[t]??null)}autoScroll(e){const t=this.options.root.querySelector(".flows-body");if(!t)return;const o=t.getBoundingClientRect();e<o.left+we?t.scrollLeft-=ge:e>o.right-we&&(t.scrollLeft+=ge)}finishActiveDrag(e){const t=this.active;t&&(this.active=null,t.preview.remove(),t.placeholder.remove(),t.sourceColumnElement.classList.remove("is-dragging"),this.options.root.classList.remove("is-flow-column-dragging"),this.suppressNextClick=!0,e&&this.hasActiveTargetChanged(t)&&t.insertionIndex!==null&&this.options.onDrop(t.flowId,t.insertionIndex))}addWindowListeners(e){this.eventWindow=e,e.addEventListener("pointermove",this.handlePointerMove,!0),e.addEventListener("pointerup",this.handlePointerUp,!0),e.addEventListener("pointercancel",this.handlePointerCancel,!0),e.addEventListener("blur",this.handleWindowBlur,!0)}removeWindowListeners(){const e=this.eventWindow??window;this.eventWindow=null,e.removeEventListener("pointermove",this.handlePointerMove,!0),e.removeEventListener("pointerup",this.handlePointerUp,!0),e.removeEventListener("pointercancel",this.handlePointerCancel,!0),e.removeEventListener("blur",this.handleWindowBlur,!0)}}const be="flows-styles",Ft=`
#flows-root {
  --flows-column-expanded-width: 272px;
  --flows-card-border: 0;
  --flows-card-shadow: 0 1px 1px color-mix(in srgb, var(--text-primary) 25%, transparent), 0 0 0 1px color-mix(in srgb, var(--text-primary) 6%, transparent);
  --flows-list-shadow: 0 1px 1px color-mix(in srgb, var(--text-primary) 16%, transparent), 0 0 1px color-mix(in srgb, var(--text-primary) 31%, transparent);
  --flows-on-wallpaper-text: var(--workspace-dynamic-text-color, var(--text-primary));
  --flows-on-wallpaper-bg: var(--workspace-dynamic-header-bg, color-mix(in srgb, var(--surface-base) 24%, transparent));
  --flows-on-wallpaper-button-bg-hover: var(--workspace-dynamic-button-bg-hover, color-mix(in srgb, var(--text-primary) 16%, transparent));
  --flows-on-wallpaper-button-bg-active: var(--workspace-dynamic-button-bg-active, color-mix(in srgb, var(--text-primary) 22%, transparent));
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: transparent;
  color: var(--workspace-dynamic-text-color, var(--text-primary));
  font-family: "Poppins", "Inter", "Segoe UI", "Roboto", "Arial", sans-serif;
}

#flows-root *,
#flows-root *::before,
#flows-root *::after {
  box-sizing: border-box;
}

.flows-page {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  width: 100%;
  height: 100%;
}

.flows-header {
  display: flex;
  flex-shrink: 0;
  flex-direction: column;
  gap: 8px;
  padding: 8px 12px;
  background: var(--workspace-dynamic-header-bg, color-mix(in srgb, var(--surface-base) 24%, transparent));
  color: var(--workspace-dynamic-text-color, var(--text-primary));
  backdrop-filter: blur(10px);
}

.flows-header-title-block {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 6px;
}

.flows-header-title-row {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 4px;
}

.flows-header-title {
  margin: 0;
  overflow: hidden;
  color: var(--workspace-dynamic-text-color, var(--text-primary));
  font-size: 18px;
  font-weight: 700;
  line-height: 24px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.flows-header-title-row .flows-header-action {
  flex: 0 0 auto;
}

.flows-header-action {
  display: inline-flex;
  height: 32px;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 0 !important;
  border-radius: 6px !important;
  color: var(--workspace-dynamic-icon-color, var(--text-primary)) !important;
  background: transparent !important;
  font-size: 13px !important;
  font-weight: 700 !important;
  line-height: 1 !important;
  padding: 0 10px !important;
}

.flows-header-action:hover,
.flows-header-action:focus-visible,
.flows-header-action:active,
.flows-header-action[aria-pressed="true"] {
  color: var(--workspace-dynamic-icon-color, var(--text-primary)) !important;
  background: var(--workspace-dynamic-button-bg-active, color-mix(in srgb, var(--text-primary) 22%, transparent)) !important;
}

.flows-body {
  display: flex;
  min-height: 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 12px 16px 16px;
}

.flows-center-state {
  display: flex;
  flex: 1;
  height: 100%;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.flows-state-text {
  margin: 0;
  max-width: 32rem;
  color: var(--workspace-dynamic-text-color, var(--text-secondary));
  font-size: 15px;
  line-height: 1.6;
}

.flows-board {
  display: flex;
  width: max-content;
  min-width: max-content;
  height: 100%;
  align-items: flex-start;
  gap: 18px;
}

.flows-body::-webkit-scrollbar,
.flows-column-task-list::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.flows-body::-webkit-scrollbar-track,
.flows-column-task-list::-webkit-scrollbar-track {
  background: transparent;
}

.flows-body::-webkit-scrollbar-thumb,
.flows-column-task-list::-webkit-scrollbar-thumb {
  border: 2px solid color-mix(in srgb, var(--surface-hover) 78%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--border-strong) 78%, transparent);
}

.flows-column {
  position: relative;
  display: flex;
  width: var(--flows-column-expanded-width);
  min-width: var(--flows-column-expanded-width);
  flex: 0 0 var(--flows-column-expanded-width);
  height: auto;
  max-height: 100%;
  align-self: flex-start;
  flex-direction: column;
  overflow: visible;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  backdrop-filter: none;
  transition: width 220ms ease, min-width 220ms ease;
}

.flows-column.is-dragging {
  opacity: 0.28;
}

.flows-column-drag-preview {
  position: fixed;
  z-index: 260;
  pointer-events: none;
  opacity: 0.92;
  transform: rotate(1deg);
  box-shadow: 0 18px 38px color-mix(in srgb, var(--text-primary) 18%, transparent);
}

.flows-column-drag-placeholder {
  flex: 0 0 auto;
  border: 2px dashed color-mix(in srgb, var(--text-muted) 55%, transparent);
  border-radius: 18px;
  background: color-mix(in srgb, var(--surface-base) 26%, transparent);
}

.is-flow-column-dragging .flows-column {
  cursor: grabbing;
}

.flows-column.is-collapsed {
  width: 52px;
  min-width: 52px;
  flex-basis: 52px;
  height: auto;
  max-height: calc(100% - 8px);
  overflow: hidden;
  border: var(--flows-card-border);
  border-radius: 12px;
  background: var(--surface-base);
  box-shadow: var(--flows-list-shadow);
}

.flows-column.is-collapsed .flows-column-expanded {
  display: none;
}

.flows-column:not(.is-collapsed) .flows-column-collapsed {
  display: none;
}

.flows-column-collapsed {
  display: flex;
  width: 100%;
  min-height: 9rem;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  border: 0;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  padding: 14px 0;
  transition: background-color 140ms ease, color 140ms ease;
}

.flows-column-collapsed:hover {
  background: var(--surface-hover);
  color: var(--text-secondary);
}

.flows-column-collapsed-title {
  max-height: 14rem;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.flows-column-expanded {
  display: flex;
  width: 100%;
  min-height: 0;
  flex-direction: column;
}

.flows-column-header {
  position: relative;
  flex-shrink: 0;
  overflow: hidden;
  border: var(--flows-card-border);
  border-radius: 14px;
  background: var(--surface-base);
  box-shadow: var(--flows-list-shadow);
  padding: 10px 12px 10px 12px;
}

.flows-column-title-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-top: 2px;
}

.flows-column-title-wrap {
  display: flex;
  min-width: 0;
  flex: 1 1 auto;
  align-items: center;
  gap: 8px;
}

.flows-column-title-actions {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 4px;
}

.flows-column-title {
  margin: 0;
  min-width: 0;
  flex: 1 1 auto;
}

.flows-flow-icon {
  flex: 0 0 auto;
}

.flows-column-collapsed-icon {
  margin-top: 1px;
}

.flows-flow-icon--indigo { color: var(--interactive-primary-hover); }
.flows-flow-icon--violet { color: #a78bfa; }
.flows-flow-icon--fuchsia { color: #e879f9; }
.flows-flow-icon--rose { color: var(--status-danger-hover); }
.flows-flow-icon--orange { color: #fb923c; }
.flows-flow-icon--amber { color: #fbbf24; }
.flows-flow-icon--lime { color: #84cc16; }
.flows-flow-icon--emerald { color: var(--status-success); }
.flows-flow-icon--teal { color: #14b8a6; }
.flows-flow-icon--cyan { color: #06b6d4; }
.flows-flow-icon--blue { color: var(--status-info); }
.flows-flow-icon--slate { color: var(--text-muted); }

.flows-appearance-button {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  padding: 0;
  transition: background-color 140ms ease, color 140ms ease;
}

.flows-appearance-button:hover,
.flows-appearance-button:focus-visible,
.flows-appearance-button[aria-expanded="true"] {
  background: var(--surface-muted);
  outline: none;
}

.flows-column-title-icon-button {
  width: 28px;
  height: 28px;
  border-radius: 8px;
}

.flows-edit-title-icon-button {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: var(--surface-hover);
  box-shadow: inset 0 0 0 1px var(--border-default);
}

.flows-edit-textarea {
  min-height: 96px;
  resize: vertical;
}

.flows-appearance-popover {
  display: grid;
  width: 236px;
  gap: 12px;
  border: 1px solid color-mix(in srgb, var(--border-default) 92%, transparent);
  border-radius: 14px;
  background: color-mix(in srgb, var(--surface-base) 98%, transparent);
  box-shadow: 0 16px 34px color-mix(in srgb, var(--text-primary) 16%, transparent);
  padding: 12px;
}

.flows-appearance-icon-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 6px;
}

.flows-appearance-icon-option,
.flows-appearance-color-option {
  border: 0;
  background: transparent;
  cursor: pointer;
  padding: 0;
}

.flows-appearance-icon-option {
  display: inline-flex;
  width: 22px;
  height: 22px;
  align-items: center;
  justify-content: center;
  border-radius: 7px;
  transition: background-color 140ms ease, box-shadow 140ms ease;
}

.flows-appearance-icon-option:hover,
.flows-appearance-icon-option.is-selected {
  background: var(--surface-hover);
  box-shadow: inset 0 0 0 1px currentColor;
}

.flows-appearance-color-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.flows-appearance-color-option {
  display: inline-flex;
  width: 22px;
  height: 22px;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  transition: box-shadow 140ms ease, transform 140ms ease;
}

.flows-appearance-color-option span {
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: var(--flow-edit-color, var(--text-muted));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text-primary) 8%, transparent);
}

.flows-appearance-color-option:hover {
  transform: scale(1.06);
}

.flows-appearance-color-option.is-selected {
  box-shadow:
    0 0 0 2px var(--surface-base),
    0 0 0 4px var(--flow-edit-color, var(--text-muted));
}

.flows-column-title-button {
  display: block;
  width: 100%;
  min-width: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  padding: 3px 5px;
  text-align: left;
}

.flows-column-title-button:hover,
.flows-column-title-button:focus-visible {
  background: color-mix(in srgb, var(--text-primary) 6%, transparent);
  outline: none;
}

.flows-column-title-text {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--text-secondary);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0;
}

.flows-column-title-input {
  width: 100%;
  min-width: 0;
  height: 30px;
  border: 0;
  border-radius: 6px;
  background: var(--surface-base);
  box-shadow: inset 0 0 0 1px var(--border-strong);
  color: var(--text-secondary);
  font: inherit;
  font-size: 16px;
  font-weight: 700;
  line-height: 20px;
  padding: 4px 7px;
}

.flows-column-title-input:focus {
  outline: none;
}

.flows-column-icon-button {
  display: inline-flex;
  width: 26px;
  height: 26px;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}

.flows-column-icon-button:hover {
  background: var(--surface-muted);
  color: var(--text-secondary);
}

.flows-column-menu-container {
  position: relative;
  flex: 0 0 auto;
}

.flows-column-menu-trigger {
  margin-right: -6px;
}

.flows-column-menu {
  width: 144px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--border-default) 92%, transparent);
  border-radius: 12px;
  background: color-mix(in srgb, var(--surface-base) 98%, transparent);
  box-shadow: 0 12px 28px color-mix(in srgb, var(--text-primary) 14%, transparent);
  padding: 4px 0;
}

.flows-column-menu-item {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 8px;
  border: 0;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  font-size: 13px;
  font-weight: 650;
  padding: 8px 12px;
  text-align: left;
  transition: background-color 140ms ease, color 140ms ease;
}

.flows-column-menu-item:hover {
  background: var(--surface-hover);
  color: var(--text-secondary);
}

.flows-column-menu-item-icon {
  display: inline-flex;
}

.flows-column-menu-item--danger {
  border-top: 1px solid color-mix(in srgb, var(--surface-muted) 95%, transparent);
  color: var(--status-danger);
  margin-top: 4px;
}

.flows-column-menu-item--danger:hover {
  background: var(--status-danger-subtle);
  color: var(--status-danger-foreground);
}

.flows-column-focus {
  flex: 0 0 auto;
  padding: 8px 4px 0;
}

.flows-focus-card {
  display: grid;
  border: var(--flows-card-border);
  border-radius: 8px;
  background: var(--surface-base);
  box-shadow: var(--flows-card-shadow);
  padding: 8px 10px;
}

.flows-focus-type-icon {
  display: inline-flex;
  width: 22px;
  height: 22px;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  border-radius: 7px;
  background: var(--surface-hover);
}

.flows-focus-type-icon--slate { color: var(--text-muted); }
.flows-focus-type-icon--blue { color: var(--status-info); }
.flows-focus-type-icon--emerald { color: var(--status-success); }
.flows-focus-type-icon--amber { color: var(--status-warning); }
.flows-focus-type-icon--rose { color: var(--status-danger); }
.flows-focus-type-icon--violet { color: #7c3aed; }

.flows-focus-title-row {
  display: flex;
  min-width: 0;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.flows-focus-title-group {
  display: flex;
  min-width: 0;
  flex: 1 1 auto;
  align-items: center;
  gap: 7px;
}

.flows-focus-title {
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0;
  line-height: 1.35;
}

.flows-focus-actions {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 3px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 140ms ease;
}

.flows-focus-card:hover .flows-focus-actions,
.flows-focus-card:focus-within .flows-focus-actions {
  opacity: 1;
  pointer-events: auto;
}

.flows-focus-icon-button {
  display: inline-flex;
  width: 24px;
  height: 24px;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}

.flows-focus-icon-button:hover,
.flows-focus-icon-button:focus-visible {
  background: var(--surface-muted);
  color: var(--text-secondary);
  outline: none;
}

.flows-column-task-list {
  display: flex;
  min-height: 0;
  flex: 0 1 auto;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
  padding: 10px 4px 0;
}

.flows-task-card {
  display: block;
  width: 100%;
  border: var(--flows-card-border);
  border-radius: 8px;
  background: var(--surface-base);
  box-shadow: var(--flows-card-shadow);
  cursor: pointer;
  padding: 14px;
  text-align: left;
  transition: background-color 140ms ease, box-shadow 140ms ease;
}

.flows-task-card:hover {
  background: var(--surface-hover);
}

.flows-task-card:disabled {
  cursor: default;
}

.flows-task-title {
  margin: 0 0 12px;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 650;
  line-height: 1.5;
}

.flows-task-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  color: var(--text-muted);
}

.flows-task-meta-item {
  border-radius: 999px;
  background: var(--surface-hover);
  font-size: 11px;
  font-weight: 650;
  padding: 3px 7px;
  text-transform: capitalize;
}

.flows-task-composer {
  width: 100%;
  flex: 0 0 auto;
}

.flows-add-task-button {
  display: flex;
  width: 100%;
  min-height: 44px;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  border: 0;
  border-radius: 8px;
  background: var(--flows-on-wallpaper-bg);
  color: var(--flows-on-wallpaper-text);
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  padding: 0 14px;
  backdrop-filter: blur(10px);
  transition: background-color 140ms ease;
}

.flows-add-task-button:hover,
.flows-add-task-button:focus-visible {
  background: var(--flows-on-wallpaper-button-bg-hover);
  outline: none;
}

.flows-add-task-button:active {
  background: var(--flows-on-wallpaper-button-bg-active);
}

.flows-task-composer-expanded {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.flows-task-composer-textarea {
  width: 100%;
  min-height: 64px;
  max-height: 160px;
  border: 0;
  border-radius: 8px;
  background: var(--surface-base);
  box-shadow: var(--flows-card-shadow);
  color: var(--text-secondary);
  font: inherit;
  font-size: 16px;
  line-height: 1.45;
  outline: none;
  overflow-y: auto;
  padding: 10px 12px;
  resize: none;
}

.flows-task-composer-textarea::placeholder {
  color: var(--text-muted);
}

.flows-task-composer-textarea:focus-visible {
  box-shadow: var(--flows-card-shadow), 0 0 0 2px color-mix(in srgb, var(--text-muted) 28%, transparent);
}

.flows-task-composer-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.flows-task-composer-error {
  margin-top: 6px;
  color: var(--status-danger);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.35;
}

@media (min-width: 768px) {
  .flows-task-composer-textarea {
    font-size: 13px;
  }
}

.flows-add-flow-panel {
  display: flex;
  width: var(--flows-column-expanded-width);
  height: fit-content;
  flex: 0 0 var(--flows-column-expanded-width);
  flex-direction: column;
  border-radius: 10px;
  background: var(--flows-on-wallpaper-bg);
  box-shadow: none;
  backdrop-filter: blur(10px);
}

.flows-add-flow-button {
  display: flex;
  width: 100%;
  min-height: 44px;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--flows-on-wallpaper-text);
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  padding: 0 14px;
  transition: background-color 140ms ease;
}

.flows-add-flow-button:hover,
.flows-add-flow-button:focus-visible {
  background: var(--flows-on-wallpaper-button-bg-hover);
  outline: none;
}

.flows-add-flow-button:active {
  background: var(--flows-on-wallpaper-button-bg-active);
}

.flows-add-flow-button:disabled {
  cursor: default;
  opacity: 0.64;
}

.flows-column-state {
  display: flex;
  min-height: 84px;
  align-items: center;
  justify-content: center;
  border: 2px dashed color-mix(in srgb, var(--border-default) 82%, transparent);
  border-radius: 14px;
  color: var(--text-muted);
  font-size: 12px;
  font-weight: 700;
  text-align: center;
  padding: 20px;
}

.flows-organize-modal {
  position: fixed;
  inset: 0;
  z-index: 230;
  display: flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--text-primary) 22%, transparent);
  backdrop-filter: blur(8px);
  padding: 12px;
}

.flows-organize-dialog {
  display: flex;
  width: min(454px, 100%);
  max-height: min(568px, calc(100vh - 24px));
  overflow: hidden;
  flex-direction: column;
  border-radius: 18px;
  background: var(--surface-base);
  box-shadow: 0 24px 64px color-mix(in srgb, var(--text-primary) 24%, transparent);
}

.flows-organize-dialog--multi-column {
  width: min(920px, 100%);
}

.flows-organize-header {
  display: flex;
  min-height: 68px;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border-bottom: 1px solid var(--surface-muted);
  padding: 16px 26px;
}

.flows-organize-title-wrap {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 12px;
  color: var(--text-muted);
}

.flows-organize-title {
  margin: 0;
  overflow: hidden;
  color: var(--text-secondary);
  font-size: 20px;
  font-weight: 750;
  letter-spacing: 0;
  line-height: 1.25;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.flows-organize-close {
  display: inline-flex;
  width: 34px;
  height: 34px;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}

.flows-organize-close:hover {
  background: var(--surface-muted);
  color: var(--text-secondary);
}

.flows-organize-close:disabled {
  cursor: default;
  opacity: 0.5;
}

.flows-organize-body {
  display: grid;
  min-height: 0;
  gap: 6px;
  overflow-y: auto;
  padding: 18px 10px 26px;
}

.flows-organize-body--multi-column {
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  align-content: start;
  align-items: start;
  column-gap: 8px;
}

.flows-organize-row {
  display: flex;
  min-height: 56px;
  align-items: center;
  gap: 10px;
  justify-content: space-between;
  border: 1px solid transparent;
  border-radius: 12px;
  padding: 0 10px;
  transition: background-color 140ms ease, opacity 140ms ease;
}

.flows-organize-row:hover,
.flows-organize-row:focus-within {
  background: var(--surface-hover);
}

.flows-organize-row.is-dragging {
  opacity: 0.42;
}

.flows-organize-row.is-pending {
  opacity: 0.68;
}

.flows-organize-row.is-hidden .flows-organize-title-button,
.flows-organize-row.is-hidden .flows-organize-title-text {
  color: var(--text-muted);
}

.flows-organize-row.is-hidden .flows-organize-icon {
  opacity: 0.38;
}

.flows-organize-row-main {
  display: flex;
  min-width: 0;
  flex: 1 1 auto;
  align-items: center;
  gap: 12px;
  color: var(--text-secondary);
  font: inherit;
  padding: 0 4px;
}

.flows-organize-hide {
  display: inline-flex;
  width: 30px;
  height: 30px;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  opacity: 0;
  padding: 0;
  transition: background-color 140ms ease, color 140ms ease, opacity 140ms ease;
}

.flows-organize-row:hover .flows-organize-hide,
.flows-organize-row:focus-within .flows-organize-hide {
  opacity: 1;
}

.flows-organize-hide:hover,
.flows-organize-hide:focus-visible {
  background: var(--surface-muted);
  color: var(--text-secondary);
  outline: none;
}

.flows-organize-hide:disabled {
  cursor: default;
  opacity: 0.34;
}

.flows-organize-hide:disabled:hover {
  background: transparent;
  color: var(--text-muted);
}

.flows-organize-drop-placeholder {
  min-height: 56px;
  border-radius: 12px;
  background: var(--surface-muted);
  pointer-events: none;
}

.flows-organize-drag-handle {
  display: inline-flex;
  width: 24px;
  height: 28px;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--text-muted);
  cursor: grab;
  opacity: 0.72;
  padding: 0;
  transition: background-color 140ms ease, color 140ms ease, opacity 140ms ease;
}

.flows-organize-drag-handle:hover,
.flows-organize-drag-handle:focus-visible {
  background: var(--surface-muted);
  color: var(--text-muted);
  opacity: 1;
}

.flows-organize-drag-handle:active {
  cursor: grabbing;
}

.flows-organize-drag-handle:disabled {
  cursor: default;
  opacity: 0.36;
}

.flows-organize-label {
  min-width: 0;
  flex: 1 1 auto;
  overflow: hidden;
  color: var(--text-secondary);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.35;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.flows-organize-title-button {
  display: block;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font: inherit;
  padding: 3px 5px;
  text-align: left;
}

.flows-organize-title-button:hover,
.flows-organize-title-button:focus-visible {
  background: color-mix(in srgb, var(--text-primary) 6%, transparent);
  outline: none;
}

.flows-organize-title-text {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.flows-organize-title-input {
  width: 100%;
  min-width: 0;
  height: 30px;
  border: 0;
  border-radius: 7px;
  background: var(--surface-base);
  box-shadow: inset 0 0 0 2px var(--border-strong);
  color: var(--text-secondary);
  font: inherit;
  font-size: 16px;
  font-weight: 600;
  line-height: 20px;
  padding: 4px 7px;
}

.flows-organize-title-input:focus {
  outline: none;
}

.flows-organize-empty {
  margin: 28px 14px;
  color: var(--text-muted);
  font-size: 14px;
  font-weight: 600;
  text-align: center;
}

.flows-organize-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  border-top: 1px solid var(--surface-muted);
  background: color-mix(in srgb, var(--surface-hover) 72%, transparent);
  padding: 18px 26px;
}

.flows-organize-done {
  min-width: 96px !important;
  height: 40px !important;
  border-radius: 14px !important;
  background: var(--text-secondary) !important;
  color: var(--surface-base) !important;
  font-size: 14px !important;
  font-weight: 750 !important;
}

.flows-organize-done:hover,
.flows-organize-done:focus-visible {
  background: var(--text-primary) !important;
  color: var(--surface-base) !important;
}

.flows-edit-container {
  max-width: 28rem;
}

.flows-focus-modal-container {
  width: min(500px, calc(100vw - 32px));
}

.flows-focus-modal-body {
  max-height: min(72vh, 680px);
  overflow-y: auto;
}

.flows-focus-modal-form {
  display: grid;
  gap: 10px;
  margin: 0;
}

.flows-focus-field {
  margin-bottom: 0;
}

.flows-focus-textarea {
  min-height: 86px;
}

.flows-focus-complete-summary {
  display: grid;
  gap: 5px;
  border-radius: 8px;
  background: var(--surface-hover);
  padding: 10px 12px;
}

.flows-focus-complete-title {
  margin: 0;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 750;
  line-height: 1.35;
}

.flows-focus-complete-criteria {
  margin: 0;
  color: var(--text-muted);
  font-size: 12px;
  font-weight: 550;
  line-height: 1.45;
}

.flows-edit-dialog {
  display: grid;
  gap: 16px;
  margin: 0;
}

.flows-edit-field-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.flows-edit-title-control-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.flows-edit-title-input {
  min-width: 0;
  flex: 1 1 auto;
}

.flows-edit-dropdown {
  min-width: 0;
}

.flows-edit-dropdown-icon,
.flows-edit-dropdown-option-icon {
  flex: 0 0 auto;
}

.flows-edit-dropdown-check {
  color: var(--text-muted);
}

.flows-edit-dropdown-tone--slate { color: var(--text-muted); }
.flows-edit-dropdown-tone--blue { color: var(--status-info); }
.flows-edit-dropdown-tone--emerald { color: var(--status-success); }
.flows-edit-dropdown-tone--amber { color: var(--status-warning); }
.flows-edit-dropdown-tone--rose { color: var(--status-danger); }
.flows-edit-dropdown-tone--violet { color: #7c3aed; }

.flows-edit-color--indigo { --flow-edit-color: var(--interactive-primary-hover); }
.flows-edit-color--violet { --flow-edit-color: #a78bfa; }
.flows-edit-color--fuchsia { --flow-edit-color: #e879f9; }
.flows-edit-color--rose { --flow-edit-color: var(--status-danger-hover); }
.flows-edit-color--orange { --flow-edit-color: #fb923c; }
.flows-edit-color--amber { --flow-edit-color: #fbbf24; }
.flows-edit-color--lime { --flow-edit-color: #a3e635; }
.flows-edit-color--emerald { --flow-edit-color: var(--status-success-hover); }
.flows-edit-color--teal { --flow-edit-color: #2dd4bf; }
.flows-edit-color--cyan { --flow-edit-color: #22d3ee; }
.flows-edit-color--blue { --flow-edit-color: var(--status-info); }
.flows-edit-color--slate { --flow-edit-color: var(--text-muted); }
.flows-edit-color--indigo span { background: var(--interactive-primary-hover); }
.flows-edit-color--violet span { background: #a78bfa; }
.flows-edit-color--fuchsia span { background: #e879f9; }
.flows-edit-color--rose span { background: var(--status-danger-hover); }
.flows-edit-color--orange span { background: #fb923c; }
.flows-edit-color--amber span { background: #fbbf24; }
.flows-edit-color--lime span { background: #a3e635; }
.flows-edit-color--emerald span { background: var(--status-success-hover); }
.flows-edit-color--teal span { background: #2dd4bf; }
.flows-edit-color--cyan span { background: #22d3ee; }
.flows-edit-color--blue span { background: var(--status-info); }
.flows-edit-color--slate span { background: var(--text-muted); }

.flows-edit-error {
  margin: 0;
  border-radius: 10px;
  background: var(--status-danger-subtle);
  color: var(--status-danger-foreground);
  font-size: 13px;
  font-weight: 650;
  padding: 10px 12px;
}


@media (min-width: 768px) {
  .flows-header {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  .flows-header-title-block {
    flex-direction: row;
    align-items: center;
    gap: 12px;
  }
}

@media (max-width: 640px) {
  #flows-root {
    --flows-column-expanded-width: 272px;
  }

  .flows-body {
    padding: 12px 12px 16px;
  }

  .flows-edit-field-grid {
    grid-template-columns: 1fr;
  }
}
`;function Et(){if(document.getElementById(be))return;const s=document.createElement("style");s.id=be,s.textContent=Ft,document.head.appendChild(s)}const ve="default",Se=[c.Draft,c.Described,c.Active,c.Completed,c.Archived,c.Cancelled],Tt=8,ze=[m.Mission,m.Objective,m.Cycle,m.Stage,m.Milestone,m.Experiment,m.Maintenance];class Dt{constructor(e,t,o){this.parent=e,this.runtime=t,this.handlers=o,this.pageElement=null,this.headerElement=null,this.bodyElement=null,this.boardElement=null,this.overlayHost=null,this.addFlowPanelElement=null,this.columnViews=new Map,this.isOrganizeModalOpen=!1,this.organizeDraggingFlowId=null,this.organizeDragOverFlowId=null,this.organizeDragPlacement=null,this.organizeDropInsertionIndex=null,this.reorderPendingFlowId=null,this.columnMenuPopover=null,this.appearancePopover=null,this.editingFlowTitleTarget=null,this.flowTitleEditInput=null,this.isCreatingFlow=!1,this.editingFlowId=null,this.editDraft=null,this.editError=null,this.isSubmittingEdit=!1,this.focusModalTarget=null,this.focusDraft=null,this.focusError=null,this.isSubmittingFocus=!1,this.expandedTaskComposerFlowId=null,this.taskComposerSubmittingFlowId=null,this.taskComposerErrorFlowId=null,this.taskDrafts=new Map,this.taskEditModal=null,this.lastState=null,this.dropdownDisposers=[],Et(),this.element=document.createElement("div"),this.element.id="flows-root",this.element.dataset.module="flows",this.parent.appendChild(this.element),this.columnDragController=new Ct({root:this.element,getState:()=>this.lastState,onDrop:(i,r)=>{this.handlers.onReorderFlow(i,r)}}),this.columnDragController.mount()}render(e){this.disposeDropdownControls(),this.lastState=e,this.ensureShell(),this.syncHeader(e),this.syncBody(e),this.syncOverlays(e),this.closeDisconnectedPopovers()}destroy(){this.closeColumnMenu(),this.closeAppearancePopover(),this.disposeDropdownControls(),this.closeTaskEditModal(),this.focusModalTarget=null,this.focusDraft=null,this.focusError=null,this.columnDragController.unmount(),this.destroyColumnViews(),this.taskDrafts.clear(),this.element.remove()}ensureShell(){if(this.pageElement&&this.bodyElement&&this.overlayHost)return;const e=document.createElement("div");e.className="flows-page";const t=document.createElement("main");t.className="flows-body";const o=document.createElement("div");o.className="flows-overlay-host",e.append(t,o),this.element.replaceChildren(e),this.pageElement=e,this.bodyElement=t,this.overlayHost=o}syncHeader(e){var o;const t=this.renderHeader(e);this.headerElement?this.headerElement.replaceWith(t):(o=this.pageElement)==null||o.prepend(t),this.headerElement=t}syncBody(e){if(!this.bodyElement)return;if(e.status==="loading"||e.status==="idle"){this.renderBodyCenterState(this.runtime.i18n.t("flows.loading"));return}if(e.status==="error"){this.renderBodyCenterState(this.runtime.i18n.t("flows.errors.load"));return}if(e.columns.length===0){this.renderBodyCenterState(this.runtime.i18n.t("flows.empty"));return}const t=e.columns.filter(o=>y(o.flow).hidden!==!0);this.syncBoard(t,e)}renderBodyCenterState(e){this.bodyElement&&(this.destroyColumnViews(),this.boardElement=null,this.addFlowPanelElement=null,this.bodyElement.replaceChildren(this.renderCenterState(e)))}syncBoard(e,t){var r;if(!this.bodyElement)return;const o=this.ensureBoard(),i=new Set(e.map(n=>n.flow.id));for(const[n,a]of this.columnViews)i.has(n)||(a.destroy(),this.columnViews.delete(n));e.forEach(n=>{const a=this.getOrCreateColumnView(n.flow.id);a.update(n),o.appendChild(a.element)}),(r=this.addFlowPanelElement)==null||r.remove(),this.addFlowPanelElement=this.renderAddFlowButton(t),o.appendChild(this.addFlowPanelElement)}ensureBoard(){if(!this.bodyElement)throw new Error("Flows body must exist before rendering board");return this.boardElement||(this.boardElement=document.createElement("div"),this.boardElement.className="flows-board",this.boardElement.dataset.flowBoard="true"),this.boardElement.parentElement!==this.bodyElement&&this.bodyElement.replaceChildren(this.boardElement),this.boardElement}getOrCreateColumnView(e){const t=this.columnViews.get(e);if(t)return t;const o=new vt({getKeys:i=>this.getColumnViewKeys(i),isCollapsed:i=>y(i.flow).collapsed===!0,renderCollapsed:i=>this.renderCollapsedColumn(i,this.getColumnVisual(i)),renderHeader:i=>this.renderColumnHeader(i,this.getColumnVisual(i)),renderFocus:i=>this.renderColumnFocus(i),renderTasksInto:(i,r)=>this.appendTaskContent(i,r)});return this.columnViews.set(e,o),o}destroyColumnViews(){for(const e of this.columnViews.values())e.destroy();this.columnViews.clear()}syncOverlays(e){if(!this.overlayHost)return;this.clearOverlayHost();const t=this.getEditingColumn(e);t&&this.overlayHost.appendChild(this.renderEditModal(t)),this.isCreatingFlow&&this.overlayHost.appendChild(this.renderEditModal(null)),this.isOrganizeModalOpen&&this.overlayHost.appendChild(this.renderOrganizeModal(e));const o=this.getFocusModalColumn(e);o&&this.overlayHost.appendChild(this.renderFocusModal(o))}clearOverlayHost(){if(this.overlayHost)for(;this.overlayHost.firstChild;)this.overlayHost.firstChild.remove()}renderHeader(e){const t=document.createElement("header");t.className="flows-header";const o=document.createElement("div");o.className="flows-header-title-block";const i=document.createElement("div");i.className="flows-header-title-row";const r=document.createElement("h1");return r.className="flows-header-title",r.textContent=this.runtime.i18n.t("flows.title"),i.append(r,this.renderHeaderActionButton({label:this.runtime.i18n.t("flows.actions.organize"),icon:"bars-3",pressed:this.isOrganizeModalOpen,onClick:()=>{this.openOrganizeModal(),this.renderCurrent()}}),this.renderHeaderActionButton({label:this.runtime.i18n.t("flows.actions.create"),icon:"plus",disabled:e.status==="loading",onClick:()=>{this.openCreateModal(),this.renderCurrent()}})),o.appendChild(i),t.appendChild(o),t}renderHeaderActionButton(e){const t=k({text:"",tone:"text",size:"sm",className:"flows-header-action",title:e.label,ariaLabel:e.label,disabled:e.disabled,onClick:e.onClick});e.pressed!==void 0&&t.setAttribute("aria-pressed",e.pressed?"true":"false");const o=g(e.icon,{size:16,strokeWidth:2});o.setAttribute("aria-hidden","true");const i=document.createElement("span");return i.textContent=e.label,t.append(o,i),t}renderCenterState(e){const t=document.createElement("div");t.className="flows-center-state";const o=document.createElement("p");return o.className="flows-state-text",o.textContent=e,t.appendChild(o),t}getColumnViewKeys(e){var n;const t=e.flow.id,o=this.getColumnVisual(e),i=y(e.flow),r=((n=this.editingFlowTitleTarget)==null?void 0:n.surface)==="column"&&this.editingFlowTitleTarget.flowId===t;return{root:JSON.stringify({flowId:t,collapsed:i.collapsed===!0}),collapsed:JSON.stringify({title:e.flow.title,visual:o}),header:JSON.stringify({flow:e.flow,visual:o,editingTitle:r}),focus:JSON.stringify({currentFocus:e.flow.currentFocus??null,modalTarget:this.focusModalTarget,submitting:this.isSubmittingFocus}),tasks:JSON.stringify({tasks:e.tasks,taskStatus:e.taskStatus,taskError:e.taskError,openTaskCount:e.openTaskCount,taskComposerExpanded:this.expandedTaskComposerFlowId===t,taskComposerSubmitting:this.taskComposerSubmittingFlowId===t,taskComposerError:this.taskComposerErrorFlowId===t,taskDraft:this.taskDrafts.get(t)??null})}}renderOrganizeModal(e){const t=e.columns,o=t.length>=Tt,i=document.createElement("div");i.className="flows-organize-modal",i.setAttribute("role","presentation"),i.addEventListener("click",()=>this.closeOrganizeModal());const r=document.createElement("section");r.className=`flows-organize-dialog${o?" flows-organize-dialog--multi-column":""}`,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-labelledby","flows-organize-title"),r.addEventListener("click",w=>w.stopPropagation());const n=document.createElement("header");n.className="flows-organize-header";const a=document.createElement("div");a.className="flows-organize-title-wrap";const l=g("bars-3",{size:20,strokeWidth:2});l.setAttribute("aria-hidden","true");const d=document.createElement("h2");d.id="flows-organize-title",d.className="flows-organize-title",d.textContent=this.runtime.i18n.t("flows.organize.title"),a.append(l,d);const h=document.createElement("button");h.type="button",h.className="flows-organize-close",h.title=this.runtime.i18n.t("flows.organize.close"),h.setAttribute("aria-label",h.title),h.disabled=this.reorderPendingFlowId!==null,h.appendChild(g("x-mark",{size:19,strokeWidth:2})),h.addEventListener("click",()=>this.closeOrganizeModal()),n.append(a,h);const u=document.createElement("div");if(u.className=`flows-organize-body${o?" flows-organize-body--multi-column":""}`,u.setAttribute("role","list"),u.addEventListener("dragover",w=>{this.handleOrganizeBodyDragOver(w)}),u.addEventListener("drop",w=>{this.handleOrganizeBodyDrop(w,t)}),t.length===0){const w=document.createElement("p");w.className="flows-organize-empty",w.textContent=this.runtime.i18n.t("flows.organize.empty"),u.appendChild(w)}else t.forEach((w,L)=>{u.appendChild(this.renderOrganizeRow(w,L,t))});const f=document.createElement("footer");f.className="flows-organize-footer";const P=k({text:this.runtime.i18n.t("flows.organize.done"),tone:"primary",size:"sm",className:"flows-organize-done",disabled:this.reorderPendingFlowId!==null,onClick:()=>this.closeOrganizeModal()});return f.appendChild(P),r.append(n,u,f),i.appendChild(r),i}renderOrganizeRow(e,t,o){const i=this.getColumnVisual(e),r=y(e.flow),n=this.reorderPendingFlowId===e.flow.id,a=document.createElement("div");a.className=`flows-organize-row${n?" is-pending":""}${r.hidden===!0?" is-hidden":""}`,a.setAttribute("role","listitem"),a.dataset.flowId=String(e.flow.id),a.addEventListener("dragover",f=>{this.handleOrganizeDragOver(f,a,e,t,o)}),a.addEventListener("drop",f=>{this.handleOrganizeDrop(f,a,e,t,o)});const l=document.createElement("button");l.type="button",l.className="flows-organize-drag-handle",l.draggable=this.reorderPendingFlowId===null,l.title=this.runtime.i18n.t("flows.organize.drag",{title:e.flow.title}),l.setAttribute("aria-label",l.title),l.disabled=this.reorderPendingFlowId!==null,l.appendChild(g("drag-handle",{size:16})),l.addEventListener("dragstart",f=>{this.startOrganizeDrag(f,a,e)}),l.addEventListener("dragend",()=>{this.resetOrganizeDragState()});const d=document.createElement("div");d.className="flows-organize-row-main";const h=this.renderFlowVisualIcon(i,"flows-organize-icon",16),u=document.createElement("span");return u.className="flows-organize-label",u.appendChild(this.renderFlowTitleInline(e,"organize")),d.append(l,h,u),a.append(d,this.renderOrganizeHideButton(e,r)),a}renderOrganizeHideButton(e,t){const o=t.hidden===!0,i=this.runtime.i18n.t(o?"flows.organize.show":"flows.organize.hide"),r=document.createElement("button");return r.type="button",r.className=`flows-organize-hide${o?" is-hidden":""}`,r.dataset.flowDragIgnore="true",r.disabled=this.reorderPendingFlowId!==null,r.title=i,r.setAttribute("aria-label",i),r.appendChild(g(o?"eye":"eye-slash",{size:16,strokeWidth:2})),r.addEventListener("click",()=>{this.patchFlowHidden(e,!o)}),r}renderFlowTitleInline(e,t){var n;if(((n=this.editingFlowTitleTarget)==null?void 0:n.flowId)===e.flow.id&&this.editingFlowTitleTarget.surface===t){const a=document.createElement("input");return a.type="text",a.className=t==="column"?"flows-column-title-input":"flows-organize-title-input",a.value=e.flow.title,a.maxLength=512,a.autocomplete="off",a.dataset.flowDragIgnore="true",a.setAttribute("aria-label",this.runtime.i18n.t("flows.titlePlaceholder")),a.addEventListener("keydown",l=>{if(l.key==="Enter"){l.preventDefault(),this.finishFlowTitleEdit(e.flow,!0);return}l.key==="Escape"&&(l.preventDefault(),this.finishFlowTitleEdit(e.flow,!1))}),a.addEventListener("blur",()=>{this.finishFlowTitleEdit(e.flow,!0)}),this.flowTitleEditInput=a,requestAnimationFrame(()=>{this.flowTitleEditInput===a&&(a.focus(),a.select())}),a}const i=document.createElement("button");i.type="button",i.className=t==="column"?"flows-column-title-button":"flows-organize-title-button",i.dataset.flowDragIgnore="true",i.title=this.runtime.i18n.t("flows.actions.renameFlow"),i.setAttribute("aria-label",i.title),i.addEventListener("click",()=>{this.startFlowTitleEdit(e.flow.id,t)});const r=document.createElement("span");return r.className=t==="column"?"flows-column-title-text":"flows-organize-title-text",r.textContent=e.flow.title,i.appendChild(r),i}startOrganizeDrag(e,t,o){var i;if(this.reorderPendingFlowId!==null){e.preventDefault();return}this.organizeDraggingFlowId=o.flow.id,(i=e.dataTransfer)==null||i.setData("text/plain",String(o.flow.id)),e.dataTransfer&&(e.dataTransfer.effectAllowed="move"),t.classList.add("is-dragging")}handleOrganizeDragOver(e,t,o,i,r){const n=this.organizeDraggingFlowId;if(this.reorderPendingFlowId!==null||n===null||n===o.flow.id)return;e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move");const a=this.resolveOrganizeDropPlacement(e,t),l=this.resolveOrganizeInsertionIndex(r,n,i,a);this.organizeDragOverFlowId=o.flow.id,this.organizeDragPlacement=a,this.organizeDropInsertionIndex=l,this.placeOrganizeDropPlaceholder({row:t,placement:a,show:M(r,n,l)})}async handleOrganizeDrop(e,t,o,i,r){const n=this.readOrganizeDraggedFlowId(e);if(this.reorderPendingFlowId!==null||n===null||n===o.flow.id){this.resetOrganizeDragState();return}e.preventDefault();const a=this.organizeDragOverFlowId===o.flow.id&&this.organizeDragPlacement?this.organizeDragPlacement:this.resolveOrganizeDropPlacement(e,t),l=this.organizeDragOverFlowId===o.flow.id&&this.organizeDragPlacement&&this.organizeDropInsertionIndex!==null?this.organizeDropInsertionIndex:this.resolveOrganizeInsertionIndex(r,n,i,a);e.stopPropagation(),this.resetOrganizeDragState(),await this.moveOrganizeColumn(n,l)}async handleOrganizeBodyDrop(e,t){const o=this.readOrganizeDraggedFlowId(e),i=this.organizeDropInsertionIndex;if(this.reorderPendingFlowId!==null||o===null||i===null){this.resetOrganizeDragState();return}e.preventDefault(),this.resetOrganizeDragState(),M(t,o,i)&&await this.moveOrganizeColumn(o,i)}handleOrganizeBodyDragOver(e){this.reorderPendingFlowId!==null||this.organizeDraggingFlowId===null||this.organizeDropInsertionIndex===null||(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move"))}resolveOrganizeDropPlacement(e,t){const o=t.getBoundingClientRect(),i=o.top+o.height/2;return e.clientY>i?"after":"before"}resolveOrganizeInsertionIndex(e,t,o,i){const r=e.findIndex(a=>a.flow.id===t),n=r>=0&&r<o?o-1:o;return i==="after"?n+1:n}placeOrganizeDropPlaceholder(e){if(this.element.querySelectorAll(".flows-organize-drop-placeholder").forEach(i=>i.remove()),!e.show)return;const t=e.row.parentElement;if(!t)return;const o=document.createElement("div");o.className="flows-organize-drop-placeholder",o.setAttribute("aria-hidden","true"),t.insertBefore(o,e.placement==="before"?e.row:e.row.nextElementSibling)}readOrganizeDraggedFlowId(e){var i;const t=((i=e.dataTransfer)==null?void 0:i.getData("text/plain"))??"";if(!t.trim())return this.organizeDraggingFlowId;const o=Number(t);return Number.isFinite(o)?o:this.organizeDraggingFlowId}resetOrganizeDragState(){this.organizeDraggingFlowId=null,this.organizeDragOverFlowId=null,this.organizeDragPlacement=null,this.organizeDropInsertionIndex=null,this.clearOrganizeDropIndicators()}clearOrganizeDropIndicators(){this.element.querySelectorAll(".flows-organize-row.is-dragging").forEach(e=>{e.classList.remove("is-dragging")}),this.element.querySelectorAll(".flows-organize-drop-placeholder").forEach(e=>e.remove())}async moveOrganizeColumn(e,t){if(this.lastState&&!(t<0||t>=this.lastState.columns.length)&&this.lastState.columns.some(o=>o.flow.id===e)&&M(this.lastState.columns,e,t)){this.reorderPendingFlowId=e,this.renderCurrent();try{await this.handlers.onReorderFlow(e,t)}finally{this.reorderPendingFlowId=null,this.renderCurrent()}}}openOrganizeModal(){this.closeColumnMenu(),this.isOrganizeModalOpen=!0}closeOrganizeModal(){this.reorderPendingFlowId===null&&(this.isOrganizeModalOpen=!1,this.resetOrganizeDragState(),this.renderCurrent())}getColumnVisual(e){const t=y(e.flow);return{icon:t.icon??I(),color:t.color??D()}}renderFlowVisualIcon(e,t,o){const i=g(e.icon,{size:o,strokeWidth:1.8});return i.classList.add("flows-flow-icon",t,`flows-flow-icon--${e.color}`),i.setAttribute("aria-hidden","true"),i}renderFlowAppearanceButton(e){const t=document.createElement("button");return t.type="button",t.className=`flows-appearance-button ${e.className}`,t.dataset.flowDragIgnore="true",t.title=this.runtime.i18n.t("flows.edit.appearance"),t.setAttribute("aria-label",t.title),t.setAttribute("aria-haspopup","dialog"),t.setAttribute("aria-expanded","false"),t.dataset.flowAppearanceIconClass=e.iconClassName,t.dataset.flowAppearanceIconSize=String(e.size),t.appendChild(this.renderFlowVisualIcon(e.visual,e.iconClassName,e.size)),t.addEventListener("click",o=>{o.stopPropagation(),this.openAppearancePopover(t,e.column,e.visual)}),t}openAppearancePopover(e,t,o){var n;if(((n=this.appearancePopover)==null?void 0:n.trigger)===e){this.closeAppearancePopover();return}this.closeAppearancePopover(),this.closeColumnMenu();const i=q({elevated:!0,className:"flows-appearance-popover hidden"});i.setAttribute("role","dialog"),i.setAttribute("aria-label",this.runtime.i18n.t("flows.edit.appearance")),i.dataset.flowAppearanceIcon=o.icon,i.dataset.flowAppearanceColor=o.color,i.addEventListener("mousedown",a=>a.stopPropagation()),i.append(this.renderAppearanceIconGrid(i,e,t),this.renderAppearanceColorRow(i,e,t));const r=new W({container:e,panel:i,positioning:"viewport",panelZIndex:300,onOpenChange:a=>{var l;e.setAttribute("aria-expanded",a?"true":"false"),!a&&((l=this.appearancePopover)==null?void 0:l.menu)===r&&this.closeAppearancePopover()}});this.appearancePopover={menu:r,panel:i,trigger:e},r.mount(),r.openAt({anchor:e,placement:"bottom-start",fallbackPlacements:["top-start","bottom-end","top-end"],gap:6,margin:8}),this.syncAppearancePopover(i,e)}renderAppearanceIconGrid(e,t,o){const i=document.createElement("div");return i.className="flows-appearance-icon-grid",O.forEach(r=>{const n=document.createElement("button");n.type="button",n.className="flows-appearance-icon-option",n.dataset.flowAppearanceIconOption=r,n.title=this.getThemeIconLabel(r),n.setAttribute("aria-label",n.title),n.appendChild(g(r,{size:18,strokeWidth:1.8})),n.addEventListener("click",()=>{this.applyAppearanceSelection(e,t,o,{icon:r})}),i.appendChild(n)}),i}renderAppearanceColorRow(e,t,o){const i=document.createElement("div");return i.className="flows-appearance-color-row",S.forEach(r=>{const n=document.createElement("button");n.type="button",n.className=`flows-appearance-color-option flows-edit-color--${r}`,n.dataset.flowAppearanceColorOption=r,n.title=this.runtime.i18n.t(`flows.colors.${r}`),n.setAttribute("aria-label",n.title);const a=document.createElement("span");a.setAttribute("aria-hidden","true"),n.appendChild(a),n.addEventListener("click",()=>{this.applyAppearanceSelection(e,t,o,{color:r})}),i.appendChild(n)}),i}applyAppearanceSelection(e,t,o,i){const r={icon:i.icon??this.readPopoverIcon(e),color:i.color??this.readPopoverColor(e)};e.dataset.flowAppearanceIcon=r.icon,e.dataset.flowAppearanceColor=r.color,this.syncAppearancePopover(e,t),this.editDraft&&(this.editDraft={...this.editDraft,icon:r.icon,color:r.color}),o&&this.patchFlowAppearance(o,r)}syncAppearancePopover(e,t){const o={icon:this.readPopoverIcon(e),color:this.readPopoverColor(e)},i=t.dataset.flowAppearanceIconClass??"flows-appearance-button-icon",r=Number(t.dataset.flowAppearanceIconSize);t.replaceChildren(this.renderFlowVisualIcon(o,i,Number.isFinite(r)?r:18)),e.querySelectorAll(".flows-appearance-icon-option").forEach(n=>{const a=n.dataset.flowAppearanceIconOption===o.icon;n.classList.toggle("is-selected",a),n.setAttribute("aria-pressed",a?"true":"false"),S.forEach(l=>{n.classList.remove(`flows-flow-icon--${l}`)}),n.classList.add(`flows-flow-icon--${o.color}`)}),e.querySelectorAll(".flows-appearance-color-option").forEach(n=>{const a=n.dataset.flowAppearanceColorOption===o.color;n.classList.toggle("is-selected",a),n.setAttribute("aria-pressed",a?"true":"false")})}readPopoverIcon(e){const t=e.dataset.flowAppearanceIcon??"";return O.includes(t)?t:I()}readPopoverColor(e){const t=e.dataset.flowAppearanceColor??"";return S.includes(t)?t:D()}async patchFlowAppearance(e,t){const o=y(e.flow);await this.handlers.onPatchFlow(e.flow.id,{meta:A(e.flow.meta,{...o,icon:t.icon,color:t.color})})}renderCollapsedColumn(e,t){const o=document.createElement("button");o.type="button",o.className="flows-column-collapsed",o.title=e.flow.title,o.setAttribute("aria-label",this.runtime.i18n.t("flows.expand")),o.addEventListener("click",()=>{this.patchColumnCollapsed(e,!1)});const i=this.renderFlowVisualIcon(t,"flows-column-collapsed-icon",20),r=document.createElement("span");return r.className="flows-column-collapsed-title",r.textContent=e.flow.title,o.append(i,r),o}renderColumnHeader(e,t){const o=document.createElement("header");o.className="flows-column-header";const i=document.createElement("div");i.className="flows-column-title-row";const r=document.createElement("div");r.className="flows-column-title-wrap",r.appendChild(this.renderFlowAppearanceButton({column:e,visual:t,className:"flows-column-title-icon-button",iconClassName:"flows-column-title-icon",size:18}));const n=document.createElement("button");n.type="button",n.className="flows-column-icon-button",n.dataset.flowDragIgnore="true",n.title=this.runtime.i18n.t("flows.collapse"),n.setAttribute("aria-label",n.title),n.appendChild(g("shrink",{size:16,strokeWidth:2})),n.addEventListener("click",()=>{this.patchColumnCollapsed(e,!0)});const a=document.createElement("h2");a.className="flows-column-title",a.appendChild(this.renderFlowTitleInline(e,"column")),r.appendChild(a);const l=document.createElement("div");return l.className="flows-column-title-actions",l.append(n,this.renderColumnMenu(e)),i.append(r,l),o.append(i),o}renderColumnFocus(e){const t=document.createElement("section");t.className="flows-column-focus",t.dataset.flowDragIgnore="true";const o=e.flow.currentFocus??null;if(!o)return t;const i=document.createElement("article");i.className="flows-focus-card";const r=document.createElement("div");r.className="flows-focus-title-row";const n=document.createElement("div");n.className="flows-focus-title-group";const a=this.renderFocusTypeIcon(o.type),l=document.createElement("h3");l.className="flows-focus-title",l.textContent=o.title,n.append(a,l);const d=document.createElement("div");return d.className="flows-focus-actions",d.append(this.renderFocusIconButton({label:this.runtime.i18n.t("flows.focus.edit"),icon:"pencil",disabled:!this.handlers.onPatchFlowFocus,onClick:()=>this.openFocusEditModal(e,o)})),r.append(n,d),i.append(r),t.appendChild(i),t}renderFocusTypeIcon(e){const t=this.getFocusTypeLabel(e),o=this.getFocusTypeHint(e),i=document.createElement("span");return i.className=`flows-focus-type-icon flows-focus-type-icon--${this.getFocusTypeTone(e)}`,i.title=`${t}: ${o}`,i.setAttribute("aria-label",i.title),i.appendChild(g(this.getFocusTypeIcon(e),{size:14,strokeWidth:2})),i}renderFocusIconButton(e){const t=document.createElement("button");return t.type="button",t.className="flows-focus-icon-button",t.disabled=e.disabled,t.title=e.label,t.setAttribute("aria-label",e.label),t.appendChild(g(e.icon,{size:14,strokeWidth:2})),t.addEventListener("click",e.onClick),t}renderColumnMenu(e){const t=document.createElement("div");t.className="flows-column-menu-container";const o=document.createElement("button");return o.type="button",o.className="flows-column-icon-button flows-column-menu-trigger",o.dataset.flowDragIgnore="true",o.title=this.runtime.i18n.t("flows.actions.menu"),o.setAttribute("aria-label",o.title),o.setAttribute("aria-haspopup","menu"),o.setAttribute("aria-expanded","false"),o.appendChild(g("ellipsis-horizontal",{size:18,strokeWidth:2})),o.addEventListener("click",i=>{var r;if(i.stopPropagation(),((r=this.columnMenuPopover)==null?void 0:r.trigger)===o){this.closeColumnMenu();return}this.openColumnMenu(o,e)}),t.appendChild(o),t}openColumnMenu(e,t){this.closeColumnMenu();const o=q({elevated:!0,className:"flows-column-menu hidden"});o.setAttribute("role","menu"),o.addEventListener("mousedown",r=>r.stopPropagation()),o.append(this.renderColumnMenuItem({label:this.runtime.i18n.t("flows.actions.edit"),icon:"pencil",onClick:()=>this.openEditModal(t)}),this.renderColumnMenuItem({label:this.runtime.i18n.t("flows.focus.add"),icon:"plus",disabled:!this.handlers.onCreateCurrentFlowFocus,onClick:()=>this.openFocusCreateModal(t)}),this.renderColumnMenuItem({label:this.runtime.i18n.t("flows.tasks.add"),icon:"check-box",disabled:!this.handlers.onCreateTask,onClick:()=>this.openTaskComposerFromMenu(t)}),this.renderColumnMenuItem({label:this.runtime.i18n.t("flows.actions.hideFlow"),icon:"eye-slash",onClick:()=>{this.closeColumnMenu(),this.patchFlowHidden(t,!0)}}),this.renderColumnMenuItem({label:this.runtime.i18n.t("flows.actions.delete"),icon:"trash",tone:"danger",onClick:()=>void this.deleteFlow(t)}));const i=new W({container:e,panel:o,positioning:"viewport",panelZIndex:290,onOpenChange:r=>{var n;e.setAttribute("aria-expanded",r?"true":"false"),!r&&((n=this.columnMenuPopover)==null?void 0:n.menu)===i&&this.closeColumnMenu()}});i.mount(),this.columnMenuPopover={menu:i,panel:o,trigger:e},i.openAt({anchor:e,placement:"bottom-end",fallbackPlacements:["bottom-start","top-end","top-start"],gap:6,margin:12,lockPlacementAfterOpen:!0})}renderColumnMenuItem(e){const t=document.createElement("span");t.className="flows-column-menu-item-icon",t.appendChild(g(e.icon,{size:15,strokeWidth:2}));const o=xe({label:e.label,tone:e.tone==="danger"?"danger":"default",leading:t,disabled:e.disabled,className:`flows-column-menu-item${e.tone==="danger"?" flows-column-menu-item--danger":""}`,onClick:i=>{i.stopPropagation(),!e.disabled&&e.onClick()}});return o.dataset.flowDragIgnore="true",o.setAttribute("role","menuitem"),o}openEditModal(e){const t=y(e.flow);this.closeColumnMenu(),this.editingFlowTitleTarget=null,this.flowTitleEditInput=null,this.isCreatingFlow=!1,this.editingFlowId=e.flow.id,this.editDraft={title:e.flow.title,status:e.flow.status,icon:t.icon??I(),color:t.color??D(),timeProfile:t.timeProfile??"",priority:t.priority},this.editError=null,this.renderCurrent()}openTaskComposerFromMenu(e){this.closeColumnMenu(),this.openTaskCreateModal(e)}openCreateModal(){this.closeColumnMenu(),this.isOrganizeModalOpen=!1,this.editingFlowTitleTarget=null,this.flowTitleEditInput=null,this.isCreatingFlow=!0,this.editingFlowId=null,this.editDraft=this.createNewFlowDraft(),this.editError=null}async deleteFlow(e){this.closeColumnMenu(),window.confirm(this.runtime.i18n.t("flows.delete.confirm",{title:e.flow.title}))&&await this.handlers.onDeleteFlow(e.flow.id)}async patchColumnCollapsed(e,t){const o=y(e.flow);await this.handlers.onPatchFlow(e.flow.id,{meta:A(e.flow.meta,{...o,collapsed:t})})}async patchFlowHidden(e,t){const o=y(e.flow);await this.handlers.onPatchFlow(e.flow.id,{meta:A(e.flow.meta,{...o,hidden:t})})}appendTaskContent(e,t){if(t.taskStatus==="loading"){e.appendChild(this.renderColumnState(this.runtime.i18n.t("flows.tasks.loading")));return}if(t.taskStatus==="error"){e.appendChild(this.renderColumnState(this.runtime.i18n.t("flows.tasks.errors.load")));return}t.tasks.forEach(o=>{const i=document.createElement("button");i.type="button",i.className="flows-task-card",i.dataset.flowDragIgnore="true",i.disabled=!this.handlers.onPatchTask,this.handlers.onPatchTask&&i.addEventListener("click",()=>{this.openTaskEditModal(t,o)});const r=document.createElement("p");r.className="flows-task-title",r.textContent=o.title;const n=document.createElement("div");n.className="flows-task-meta",n.append(this.renderTaskMetaItem(o.status),this.renderTaskMetaItem(o.priority)),i.append(r,n),e.appendChild(i)}),e.appendChild(this.renderAddTaskButton(t))}renderColumnState(e){const t=document.createElement("div");return t.className="flows-column-state",t.textContent=e,t}renderTaskMetaItem(e){const t=document.createElement("span");return t.className="flows-task-meta-item",t.textContent=e,t}renderAddTaskButton(e){const t=e.flow.id,o=this.expandedTaskComposerFlowId===t,i=this.taskComposerSubmittingFlowId===t,r=Oe({expanded:o,collapsedLabel:this.runtime.i18n.t("flows.tasks.add"),submitLabel:this.runtime.i18n.t("flows.tasks.add"),cancelLabel:this.runtime.i18n.t("common.cancel"),placeholder:this.runtime.i18n.t("flows.tasks.placeholder"),ariaLabel:this.runtime.i18n.t("flows.tasks.titleLabel"),classNames:{root:"flows-task-composer",collapsedButton:"flows-add-task-button",expandedForm:"flows-task-composer-expanded",textarea:"flows-task-composer-textarea",actions:"flows-task-composer-actions",submitButton:"flows-task-composer-submit",cancelButton:"flows-task-composer-cancel"},disabled:i,value:this.taskDrafts.get(t)??"",rows:2,focusOnRender:!0,collapsedIcon:"plus",dragIgnoreDatasetKey:"flowDragIgnore",onExpand:()=>this.expandTaskComposer(t),onInput:n=>{this.taskDrafts.set(t,n)},onSubmit:n=>{this.submitTaskComposer(t,n)},onCancel:()=>this.collapseTaskComposer(t)});if(this.taskComposerErrorFlowId===t){const n=document.createElement("div");n.className="flows-task-composer-error",n.textContent=this.runtime.i18n.t("flows.tasks.errors.create"),r.element.append(n)}return r.element}openTaskCreateModal(e){var o,i;if(!this.handlers.onCreateTask)return;this.closeTaskEditModal();const t=new ue({task:Lt(),labels:{...this.getTaskEditModalLabels(),title:this.runtime.i18n.t("flows.tasks.add")},capabilities:{delete:!1},port:{saveTaskPatch:r=>Promise.resolve(this.handlers.onCreateTask(e.flow.id,r)),searchGoals:(o=this.handlers.taskRelationCatalog)==null?void 0:o.searchGoals,searchStories:(i=this.handlers.taskRelationCatalog)==null?void 0:i.searchStories},onClose:()=>{this.taskEditModal===t&&(this.taskEditModal=null)}});this.taskEditModal=t,t.show()}openTaskEditModal(e,t){var r,n;if(!this.handlers.onPatchTask)return;this.closeTaskEditModal();const o=zt(t),i=new ue({task:Pt(t),labels:this.getTaskEditModalLabels(),port:{loadTask:this.handlers.onLoadTask?()=>this.handlers.onLoadTask(e.flow.id,o):void 0,saveTaskPatch:a=>this.handlers.onPatchTask(e.flow.id,o,a),deleteTask:this.handlers.onDeleteTask?()=>Promise.resolve(this.handlers.onDeleteTask(e.flow.id,o)):void 0,searchGoals:(r=this.handlers.taskRelationCatalog)==null?void 0:r.searchGoals,searchStories:(n=this.handlers.taskRelationCatalog)==null?void 0:n.searchStories},onClose:()=>{this.taskEditModal===i&&(this.taskEditModal=null)}});this.taskEditModal=i,i.show()}closeTaskEditModal(){const e=this.taskEditModal;this.taskEditModal=null,e==null||e.close()}getTaskEditModalLabels(){return{title:this.runtime.i18n.t("tasks.edit.title"),titleField:this.runtime.i18n.t("tasks.edit.titleField"),description:this.runtime.i18n.t("tasks.edit.description"),status:this.runtime.i18n.t("tasks.edit.status"),priority:this.runtime.i18n.t("tasks.edit.priority"),dueDate:this.runtime.i18n.t("tasks.edit.dueDate"),goal:this.runtime.i18n.t("tasks.edit.goal"),story:this.runtime.i18n.t("tasks.edit.story"),goalPlaceholder:this.runtime.i18n.t("tasks.edit.goalPlaceholder"),storyPlaceholder:this.runtime.i18n.t("tasks.edit.storyPlaceholder"),goalSearchPlaceholder:this.runtime.i18n.t("tasks.edit.goalSearchPlaceholder"),storySearchPlaceholder:this.runtime.i18n.t("tasks.edit.storySearchPlaceholder"),clearRelation:this.runtime.i18n.t("tasks.edit.clearRelation"),clearSearch:this.runtime.i18n.t("tasks.edit.clearSearch"),loadingOptions:this.runtime.i18n.t("tasks.edit.loadingOptions"),goalEmpty:this.runtime.i18n.t("tasks.edit.goalEmpty"),storyEmpty:this.runtime.i18n.t("tasks.edit.storyEmpty"),goalHint:this.runtime.i18n.t("tasks.edit.goalHint"),storyHint:this.runtime.i18n.t("tasks.edit.storyHint"),relationSearchError:this.runtime.i18n.t("tasks.edit.errors.relationSearch"),cancel:this.runtime.i18n.t("common.cancel"),save:this.runtime.i18n.t("common.save"),saving:this.runtime.i18n.t("tasks.edit.saving"),closeLabel:this.runtime.i18n.t("common.close"),loading:this.runtime.i18n.t("tasks.edit.loading"),loadError:this.runtime.i18n.t("tasks.edit.errors.load"),saveError:this.runtime.i18n.t("tasks.edit.errors.save"),deleteError:this.runtime.i18n.t("tasks.edit.errors.delete"),titleRequired:this.runtime.i18n.t("tasks.edit.errors.titleRequired"),actionsLabel:this.runtime.i18n.t("tasks.edit.actions"),deleteTask:this.runtime.i18n.t("tasks.edit.delete"),deleting:this.runtime.i18n.t("tasks.edit.deleting"),deleteConfirm:this.runtime.i18n.t("tasks.edit.deleteConfirm",{title:"{title}"}),getStatusLabel:e=>this.getStatusLabel(e),getPriorityLabel:e=>this.getPriorityLabel(e),unsaved:{title:this.runtime.i18n.t("tasks.edit.unsaved.title"),message:this.runtime.i18n.t("tasks.edit.unsaved.message"),keepEditing:this.runtime.i18n.t("tasks.edit.unsaved.keepEditing"),discard:this.runtime.i18n.t("tasks.edit.unsaved.discard"),saveChanges:this.runtime.i18n.t("tasks.edit.unsaved.saveChanges")}}}expandTaskComposer(e){this.handlers.onCreateTask&&(this.expandedTaskComposerFlowId=e,this.taskComposerErrorFlowId=null,this.rerenderCurrentState())}collapseTaskComposer(e){this.taskComposerSubmittingFlowId!==e&&(this.taskDrafts.delete(e),this.expandedTaskComposerFlowId===e&&(this.expandedTaskComposerFlowId=null),this.taskComposerErrorFlowId===e&&(this.taskComposerErrorFlowId=null),this.rerenderCurrentState())}async submitTaskComposer(e,t){const o=t.trim();if(!(!o||!this.handlers.onCreateTask)){this.taskDrafts.set(e,t),this.taskComposerSubmittingFlowId=e,this.taskComposerErrorFlowId=null,this.rerenderCurrentState();try{await this.handlers.onCreateTask(e,o),this.taskDrafts.delete(e),this.expandedTaskComposerFlowId===e&&(this.expandedTaskComposerFlowId=null)}catch{this.taskComposerErrorFlowId=e}finally{this.taskComposerSubmittingFlowId===e&&(this.taskComposerSubmittingFlowId=null),this.rerenderCurrentState()}}}rerenderCurrentState(){this.lastState&&this.render(this.lastState)}renderAddFlowButton(e){const t=document.createElement("aside");t.className="flows-add-flow-panel",t.dataset.flowDragIgnore="true";const o=document.createElement("button");return o.type="button",o.className="flows-add-flow-button",o.disabled=e.status==="loading",o.append(g("plus",{size:16,strokeWidth:2}),document.createTextNode(this.runtime.i18n.t("flows.actions.addFlow"))),o.addEventListener("click",()=>{this.openCreateModal(),this.renderCurrent()}),t.appendChild(o),t}renderEditModal(e){var u;const t=e===null,o=this.editDraft??(t?this.createNewFlowDraft():this.createEditDraft(e)),{overlay:i,container:r,body:n,footer:a}=R(this.runtime.i18n.t(t?"flows.create.title":"flows.edit.title"),{onClose:()=>this.closeEditModal(),intent:"form"});r.classList.add("flows-edit-container"),(u=r.querySelector("h2"))==null||u.classList.add("flows-edit-title"),n.classList.add("flows-edit-body");const l=document.createElement("form");if(l.className="flows-edit-dialog",l.addEventListener("submit",f=>{f.preventDefault(),this.submitEditModal(e,l)}),l.append(this.renderTitleField(e,o)),l.append(this.renderEditTextareaField({name:"description",label:this.runtime.i18n.t("flows.edit.description"),value:o.description,placeholder:this.runtime.i18n.t("flows.edit.descriptionPlaceholder")})),t||l.appendChild(this.renderEditFieldGrid([this.renderStatusField(o.status),this.renderPriorityField(o.priority)])),l.append(this.renderTextField({name:"timeProfile",label:this.runtime.i18n.t("flows.edit.timeProfile"),value:o.timeProfile,placeholder:this.runtime.i18n.t("flows.edit.timeProfilePlaceholder")})),this.editError){const f=document.createElement("p");f.className="flows-edit-error",f.textContent=this.editError,l.appendChild(f)}n.appendChild(l);const d=_({variant:"form"});d.append(k({text:this.runtime.i18n.t("flows.edit.cancel"),tone:"text",size:"md",className:F("default"),disabled:this.isSubmittingEdit,onClick:()=>this.closeEditModal()}));const h=k({text:this.runtime.i18n.t(t?"flows.create.save":"flows.edit.save"),tone:"primary",size:"md",className:`${F("default")} flows-edit-primary`,disabled:this.isSubmittingEdit,onClick:()=>{l.requestSubmit()}});return this.isSubmittingEdit&&j(h,!0,{text:this.runtime.i18n.t(t?"flows.create.saving":"flows.edit.saving")}),d.append(h),a.appendChild(d),requestAnimationFrame(()=>{var f;(f=l.querySelector('input[name="title"]'))==null||f.focus()}),i}renderFocusModal(e){const t=this.focusModalTarget;if(!t)throw new Error("Focus modal target is required");const o=t.focusId?e.flow.currentFocus??null:null,i=t.mode==="complete",r=t.mode==="create"?"flows.focus.createTitle":t.mode==="complete"?"flows.focus.completeTitle":"flows.focus.editTitle",n=this.focusDraft??(o?this.createFocusDraft(o):this.createEmptyFocusDraft()),{overlay:a,container:l,body:d,footer:h}=R(this.runtime.i18n.t(r),{onClose:()=>this.closeFocusModal(),intent:"form"});l.classList.add("flows-focus-modal-container"),d.classList.add("flows-focus-modal-body");const u=document.createElement("form");if(u.className="flows-focus-modal-form",u.addEventListener("submit",w=>{w.preventDefault(),this.submitFocusModal(e,u)}),i?u.append(this.renderFocusReadonlySummary(o),this.renderFocusTextareaField({name:"evidence",label:this.runtime.i18n.t("flows.focus.evidence"),value:n.evidence,placeholder:this.runtime.i18n.t("flows.focus.evidencePlaceholder"),rows:3}),this.renderFocusTextareaField({name:"closeReason",label:this.runtime.i18n.t("flows.focus.closeReason"),value:n.closeReason,placeholder:this.runtime.i18n.t("flows.focus.closeReasonPlaceholder"),rows:3}),this.renderFocusTextField({name:"endDate",label:this.runtime.i18n.t("flows.focus.endDate"),value:n.endDate,placeholder:"YYYY-MM-DD",type:"date"})):u.append(this.renderFocusTypeField(n.type),this.renderFocusTextField({name:"title",label:this.runtime.i18n.t("flows.focus.titleLabel"),value:n.title,placeholder:this.runtime.i18n.t("flows.focus.titlePlaceholder"),required:!0}),this.renderFocusTextareaField({name:"description",label:this.runtime.i18n.t("flows.focus.description"),value:n.description,placeholder:this.runtime.i18n.t("flows.focus.descriptionPlaceholder")}),this.renderFocusTextareaField({name:"successCriteria",label:this.runtime.i18n.t("flows.focus.successCriteria"),value:n.successCriteria,placeholder:this.runtime.i18n.t("flows.focus.successCriteriaPlaceholder"),required:!0}),this.renderFocusTextareaField({name:"evidenceRequired",label:this.runtime.i18n.t("flows.focus.evidenceRequired"),value:n.evidenceRequired,placeholder:this.runtime.i18n.t("flows.focus.evidenceRequiredPlaceholder")}),this.renderEditFieldGrid([this.renderFocusTextField({name:"startDate",label:this.runtime.i18n.t("flows.focus.startDate"),value:n.startDate,placeholder:"YYYY-MM-DD",type:"date"}),this.renderFocusTextField({name:"endDate",label:this.runtime.i18n.t("flows.focus.endDate"),value:n.endDate,placeholder:"YYYY-MM-DD",type:"date"})])),this.focusError){const w=document.createElement("p");w.className="flows-edit-error",w.textContent=this.focusError,u.appendChild(w)}d.appendChild(u);const f=_({variant:"form"});f.append(k({text:this.runtime.i18n.t("common.cancel"),tone:"text",size:"md",className:F("default"),disabled:this.isSubmittingFocus,onClick:()=>this.closeFocusModal()}));const P=k({text:this.runtime.i18n.t(i?"flows.focus.completeSave":"common.save"),tone:"primary",size:"md",className:`${F("default")} flows-edit-primary`,disabled:this.isSubmittingFocus,onClick:()=>u.requestSubmit()});return this.isSubmittingFocus&&j(P,!0,{text:this.runtime.i18n.t("flows.focus.saving")}),f.append(P),h.appendChild(f),requestAnimationFrame(()=>{var L;const w=i?'textarea[name="evidence"]':'input[name="title"]';(L=u.querySelector(w))==null||L.focus()}),a}renderFocusReadonlySummary(e){const t=document.createElement("div");t.className="flows-focus-complete-summary";const o=document.createElement("p");o.className="flows-focus-complete-title",o.textContent=(e==null?void 0:e.title)??"";const i=document.createElement("p");return i.className="flows-focus-complete-criteria",i.textContent=(e==null?void 0:e.successCriteria)??"",t.append(o,i),t}renderFocusTextField(e){const t=new z({name:e.name,type:e.type??"text",value:e.value,placeholder:e.placeholder,disabled:this.isSubmittingFocus,required:e.required}).createElement();return t.dataset.flowDragIgnore="true",x({label:e.label,control:t,className:"flows-focus-field",disabled:this.isSubmittingFocus}).element}renderFocusTextareaField(e){const t=new oe({name:e.name,value:e.value,placeholder:e.placeholder,disabled:this.isSubmittingFocus,required:e.required,rows:e.rows??3,className:"flows-focus-textarea"}).createElement();return t.dataset.flowDragIgnore="true",x({label:e.label,control:t,className:"flows-focus-field",disabled:this.isSubmittingFocus}).element}renderFocusTypeField(e){return this.renderFocusDropdownField({label:this.runtime.i18n.t("flows.focus.type"),value:e,items:ze.map(t=>({value:t,label:this.getFocusTypeLabel(t),hint:this.getFocusTypeHint(t),icon:this.getFocusTypeIcon(t),tone:this.getFocusTypeTone(t)})),onSelect:t=>{St(t)&&this.updateFocusDraft({type:t})}})}renderFocusDropdownField(e){const t=e.items.find(i=>i.value===e.value)??null,o=new H({size:"md",value:t,placeholder:e.label,items:e.items,getKey:i=>i.value,getLabel:i=>i.label,getHint:i=>i.hint,ariaLabel:e.label,className:"flows-edit-dropdown",disabled:this.isSubmittingFocus,portalTarget:document.body,renderTriggerLeading:i=>this.renderDropdownIcon(i,!1),renderOptionLeading:i=>this.renderDropdownIcon(i,!0),renderOptionTrailing:(i,r)=>{if(!r)return null;const n=g("check",{size:14,strokeWidth:2.3});n.setAttribute("aria-hidden","true");const a=document.createElement("span");return a.className="flows-edit-dropdown-check",a.appendChild(n),a},onSelect:i=>e.onSelect(i.value)});return o.element.dataset.flowDragIgnore="true",this.dropdownDisposers.push(()=>o.destroy()),x({label:e.label,control:o.element,className:"flows-focus-field",disabled:this.isSubmittingFocus}).element}renderTextField(e){const t=new z({name:e.name,value:e.value,placeholder:e.placeholder,disabled:this.isSubmittingEdit}).createElement();return t.dataset.flowDragIgnore="true",x({label:e.label,control:t,disabled:this.isSubmittingEdit}).element}renderEditTextareaField(e){const t=new oe({name:e.name,value:e.value,placeholder:e.placeholder,disabled:this.isSubmittingEdit,rows:e.rows??3,className:"flows-edit-textarea"}).createElement();return t.dataset.flowDragIgnore="true",x({label:e.label,control:t,disabled:this.isSubmittingEdit}).element}renderTitleField(e,t){const o=document.createElement("div");o.className="flows-edit-title-control-row",o.appendChild(this.renderFlowAppearanceButton({column:e,visual:{icon:t.icon,color:t.color},className:"flows-edit-title-icon-button",iconClassName:"flows-edit-title-icon",size:22}));const i=new z({name:"title",value:t.title,placeholder:this.runtime.i18n.t("flows.edit.namePlaceholder"),disabled:this.isSubmittingEdit,className:"flows-edit-title-input"}).createElement();return i.dataset.flowDragIgnore="true",i.setAttribute("aria-label",this.runtime.i18n.t("flows.edit.name")),o.appendChild(i),x({label:this.runtime.i18n.t("flows.edit.name"),control:o,disabled:this.isSubmittingEdit}).element}renderEditFieldGrid(e){const t=document.createElement("div");return t.className="flows-edit-field-grid",t.append(...e),t}renderStatusField(e){return this.renderEditDropdownField({label:this.runtime.i18n.t("flows.fields.status"),value:e,items:Se.map(t=>({value:t,label:this.getStatusLabel(t),icon:this.getStatusIcon(t),tone:this.getStatusTone(t)})),onSelect:t=>{It(t)&&this.updateEditDraft({status:t})}})}renderPriorityField(e){return this.renderEditDropdownField({label:this.runtime.i18n.t("flows.fields.priority"),value:e??ve,items:[{value:ve,label:this.runtime.i18n.t("flows.edit.priorityDefault"),icon:"bars-2",tone:"slate"},...J.map(t=>({value:t,label:this.getPriorityLabel(t),icon:this.getPriorityIcon(t),tone:this.getPriorityTone(t)}))],onSelect:t=>{this.updateEditDraft({priority:Mt(t)?t:null})}})}renderEditDropdownField(e){const t=e.items.find(i=>i.value===e.value)??null,o=new H({size:"md",value:t,placeholder:e.label,items:e.items,getKey:i=>i.value,getLabel:i=>i.label,ariaLabel:e.label,className:"flows-edit-dropdown",disabled:this.isSubmittingEdit,portalTarget:document.body,renderTriggerLeading:i=>this.renderDropdownIcon(i,!1),renderOptionLeading:i=>this.renderDropdownIcon(i,!0),renderOptionTrailing:(i,r)=>{if(!r)return null;const n=g("check",{size:14,strokeWidth:2.3});n.setAttribute("aria-hidden","true");const a=document.createElement("span");return a.className="flows-edit-dropdown-check",a.appendChild(n),a},onSelect:i=>e.onSelect(i.value)});return o.element.dataset.flowDragIgnore="true",this.dropdownDisposers.push(()=>o.destroy()),x({label:e.label,control:o.element,disabled:this.isSubmittingEdit}).element}renderDropdownIcon(e,t){if(!e)return null;const o=g(e.icon,{size:t?14:15,strokeWidth:2}),i=document.createElement("span");return i.classList.add(t?"flows-edit-dropdown-option-icon":"flows-edit-dropdown-icon",`flows-edit-dropdown-tone--${e.tone}`),o.setAttribute("aria-hidden","true"),i.appendChild(o),i}updateEditDraft(e){this.editDraft&&(this.editDraft={...this.editDraft,...e})}async submitEditModal(e,t){const o=new FormData(t),i=e===null?this.readCreateDraft(o):this.readEditDraft(o,e);this.editDraft=i,this.editError=null,this.isSubmittingEdit=!0,this.renderCurrent();try{if(e===null)await this.handlers.onCreateFlow({title:i.title,description:i.description,meta:this.writeDraftPresentation(null,i,null,null)});else{const r=y(e.flow),n={title:i.title,description:i.description,meta:this.writeDraftPresentation(e.flow.meta,i,r.collapsed,r.hidden)};i.status!==e.flow.status&&(n.status=i.status),await this.handlers.onPatchFlow(e.flow.id,n)}this.isSubmittingEdit=!1,this.closeEditModal()}catch{this.isSubmittingEdit=!1,this.editError=this.runtime.i18n.t(e===null?"flows.create.error":"flows.edit.error"),this.renderCurrent()}}writeDraftPresentation(e,t,o,i){return A(e,{icon:t.icon,color:t.color,timeProfile:t.timeProfile||null,priority:t.priority,collapsed:o,hidden:i})}readCreateDraft(e){const t=this.editDraft??this.createNewFlowDraft();return this.readDraftFromForm(e,this.runtime.i18n.t("flows.defaultFlowTitle"),t.description,t.icon,t.color,t.status,t.priority)}readEditDraft(e,t){const o=this.editDraft??this.createEditDraft(t);return this.readDraftFromForm(e,t.flow.title,o.description,o.icon,o.color,o.status,o.priority)}readDraftFromForm(e,t,o,i,r,n,a){const l=v(e,"title"),d=e.has("description")?Nt(e,"description").trim():o,h=v(e,"icon"),u=v(e,"color");return{title:l||t,description:d,status:n,icon:O.includes(h)?h:i,color:S.includes(u)?u:r,timeProfile:v(e,"timeProfile"),priority:a}}createEditDraft(e){const t=y(e.flow);return{title:e.flow.title,description:e.flow.description??"",status:e.flow.status,icon:t.icon??I(),color:t.color??D(),timeProfile:t.timeProfile??"",priority:t.priority}}createNewFlowDraft(){return{title:"",description:"",status:c.Draft,icon:I(),color:D(),timeProfile:"",priority:null}}getThemeIconLabel(e){switch(e){case"academic-cap":return this.runtime.i18n.t("flows.icons.academicCap");case"bar-chart":return this.runtime.i18n.t("flows.icons.barChart");case"book-closed":return this.runtime.i18n.t("flows.icons.bookClosed");case"book-open":return this.runtime.i18n.t("flows.icons.bookOpen");case"brain":return this.runtime.i18n.t("flows.icons.brain");case"car":return this.runtime.i18n.t("flows.icons.car");case"code-brackets":return this.runtime.i18n.t("flows.icons.codeBrackets");case"command-line":return this.runtime.i18n.t("flows.icons.commandLine");case"computer-desktop":return this.runtime.i18n.t("flows.icons.computerDesktop");case"cooking-pot":return this.runtime.i18n.t("flows.icons.cookingPot");case"currency-dollar":return this.runtime.i18n.t("flows.icons.currencyDollar");case"dumbbell":return this.runtime.i18n.t("flows.icons.dumbbell");case"folder":return this.runtime.i18n.t("flows.icons.folder");case"health":return this.runtime.i18n.t("flows.icons.health");case"heart":return this.runtime.i18n.t("flows.icons.heart");case"notebook":return this.runtime.i18n.t("flows.icons.notebook");case"lotus":return this.runtime.i18n.t("flows.icons.lotus");case"paw":return this.runtime.i18n.t("flows.icons.paw");case"plane":return this.runtime.i18n.t("flows.icons.plane");case"plant":return this.runtime.i18n.t("flows.icons.plant");case"popcorn":return this.runtime.i18n.t("flows.icons.popcorn")}}getStatusLabel(e){return this.runtime.i18n.t(`flows.status.${e}`)}getStatusIcon(e){switch(e){case c.Active:return"arrow-path";case c.Completed:return"check-circle";case c.Archived:return"archive-box";case c.Cancelled:return"x-mark";case c.Described:return"map-pin";case c.Draft:default:return"status-pending"}}getStatusTone(e){switch(e){case c.Active:return"blue";case c.Completed:return"emerald";case c.Cancelled:return"rose";case c.Described:return"violet";case c.Draft:return"amber";case c.Archived:default:return"slate"}}getPriorityLabel(e){switch(e){case p.Highest:return this.runtime.i18n.t("priority.highest");case p.High:return this.runtime.i18n.t("priority.high");case p.Low:return this.runtime.i18n.t("priority.low");case p.Lowest:return this.runtime.i18n.t("priority.lowest");case p.Medium:default:return this.runtime.i18n.t("priority.medium")}}getPriorityIcon(e){switch(e){case p.Highest:return"chevron-double-up";case p.High:return"chevron-up";case p.Low:return"chevron-down";case p.Lowest:return"chevron-double-down";case p.Medium:default:return"bars-2"}}getPriorityTone(e){switch(e){case p.Highest:case p.High:return"rose";case p.Low:case p.Lowest:return"blue";case p.Medium:default:return"amber"}}getFocusTypeLabel(e){return this.runtime.i18n.t(`flows.focus.types.${e}`)}getFocusTypeHint(e){return this.runtime.i18n.t(`flows.focus.typeHints.${e}`)}getFocusTypeIcon(e){switch(e){case m.Objective:return"goal-circle";case m.Cycle:return"arrow-path";case m.Stage:return"map";case m.Milestone:return"map-pin";case m.Experiment:return"light-bulb";case m.Maintenance:return"shield-exclamation";case m.Mission:default:return"bolt"}}getFocusTypeTone(e){switch(e){case m.Objective:return"blue";case m.Cycle:return"violet";case m.Stage:return"slate";case m.Milestone:return"emerald";case m.Experiment:return"amber";case m.Maintenance:return"rose";case m.Mission:default:return"blue"}}openFocusCreateModal(e){this.handlers.onCreateCurrentFlowFocus&&(this.closeColumnMenu(),this.focusModalTarget={flowId:e.flow.id,focusId:null,mode:"create"},this.focusDraft=this.createEmptyFocusDraft(),this.focusError=null,this.renderCurrent())}openFocusEditModal(e,t){this.handlers.onPatchFlowFocus&&(this.focusModalTarget={flowId:e.flow.id,focusId:t.id,mode:"edit"},this.focusDraft=this.createFocusDraft(t),this.focusError=null,this.renderCurrent())}openFocusCompleteModal(e,t){this.handlers.onCompleteFlowFocus&&(this.focusModalTarget={flowId:e.flow.id,focusId:t.id,mode:"complete"},this.focusDraft=this.createFocusDraft(t),this.focusError=null,this.renderCurrent())}closeFocusModal(){this.isSubmittingFocus||(this.focusModalTarget=null,this.focusDraft=null,this.focusError=null,this.renderCurrent())}getFocusModalColumn(e){const t=this.focusModalTarget;return t?e.columns.find(o=>o.flow.id===t.flowId)??null:null}createEmptyFocusDraft(){return{type:m.Mission,title:"",description:"",startDate:"",endDate:"",successCriteria:"",evidenceRequired:"",evidence:"",closeReason:""}}createFocusDraft(e){return{type:e.type,title:e.title,description:e.description,startDate:e.startDate??"",endDate:e.endDate??"",successCriteria:e.successCriteria,evidenceRequired:e.evidenceRequired??"",evidence:e.evidence??"",closeReason:e.closeReason??""}}updateFocusDraft(e){this.focusDraft&&(this.focusDraft={...this.focusDraft,...e})}async submitFocusModal(e,t){var r,n,a,l,d,h;const o=this.focusModalTarget;if(!o)return;const i=o.mode==="complete"?this.readFocusCompleteDraft(t):this.readFocusDraft(t);if(this.focusDraft=i,this.focusError=null,!this.validateFocusDraft(o.mode,i)){this.renderCurrent();return}this.isSubmittingFocus=!0,this.renderCurrent();try{o.mode==="create"?await((n=(r=this.handlers).onCreateCurrentFlowFocus)==null?void 0:n.call(r,e.flow.id,this.focusDraftToCreatePayload(i))):o.mode==="edit"&&o.focusId?await((l=(a=this.handlers).onPatchFlowFocus)==null?void 0:l.call(a,e.flow.id,o.focusId,this.focusDraftToPatchPayload(i))):o.mode==="complete"&&o.focusId&&await((h=(d=this.handlers).onCompleteFlowFocus)==null?void 0:h.call(d,e.flow.id,o.focusId,this.focusDraftToCompletePayload(i))),this.isSubmittingFocus=!1,this.closeFocusModal()}catch{this.isSubmittingFocus=!1,this.focusError=this.runtime.i18n.t("flows.focus.error"),this.renderCurrent()}}readFocusDraft(e){const t=e instanceof FormData?e:new FormData(e);return{...this.focusDraft??this.createEmptyFocusDraft(),title:v(t,"title"),description:v(t,"description"),startDate:v(t,"startDate"),endDate:v(t,"endDate"),successCriteria:v(t,"successCriteria"),evidenceRequired:v(t,"evidenceRequired")}}readFocusCompleteDraft(e){const t=new FormData(e);return{...this.focusDraft??this.createEmptyFocusDraft(),evidence:v(t,"evidence"),closeReason:v(t,"closeReason"),endDate:v(t,"endDate")}}validateFocusDraft(e,t){return e==="complete"?!t.evidence&&!t.closeReason?(this.focusError=this.runtime.i18n.t("flows.focus.errors.completeEvidence"),!1):!0:!t.title||!t.successCriteria?(this.focusError=this.runtime.i18n.t("flows.focus.errors.required"),!1):!0}focusDraftToCreatePayload(e){return{type:e.type,title:e.title,description:e.description,startDate:C(e.startDate),endDate:C(e.endDate),successCriteria:e.successCriteria,evidenceRequired:C(e.evidenceRequired),isPrimary:!0}}focusDraftToPatchPayload(e){return{type:e.type,title:e.title,description:e.description,startDate:C(e.startDate),endDate:C(e.endDate),successCriteria:e.successCriteria,evidenceRequired:C(e.evidenceRequired),isPrimary:!0}}focusDraftToCompletePayload(e){return{evidence:C(e.evidence),closeReason:C(e.closeReason),endDate:C(e.endDate)}}getEditingColumn(e){return this.editingFlowId===null?null:e.columns.find(t=>t.flow.id===this.editingFlowId)??null}getColumnIndex(e){var t;return Math.max(0,((t=this.lastState)==null?void 0:t.columns.findIndex(o=>o.flow.id===e))??0)}closeEditModal(){this.isSubmittingEdit||(this.isCreatingFlow=!1,this.editingFlowId=null,this.editDraft=null,this.editError=null,this.renderCurrent())}startFlowTitleEdit(e,t){this.editingFlowTitleTarget={flowId:e,surface:t},this.flowTitleEditInput=null,this.renderCurrent()}finishFlowTitleEdit(e,t){var i,r;if(((i=this.editingFlowTitleTarget)==null?void 0:i.flowId)!==e.id)return;const o=((r=this.flowTitleEditInput)==null?void 0:r.value.trim())??"";if(this.editingFlowTitleTarget=null,this.flowTitleEditInput=null,t&&o.length>0&&o!==e.title){this.handlers.onPatchFlow(e.id,{title:o});return}this.renderCurrent()}renderCurrent(){this.lastState&&this.render(this.lastState)}closeColumnMenu(){const e=this.columnMenuPopover;e&&(this.columnMenuPopover=null,e.trigger.setAttribute("aria-expanded","false"),e.menu.close(),e.menu.unmount(),e.panel.remove())}closeAppearancePopover(){const e=this.appearancePopover;e&&(this.appearancePopover=null,e.trigger.setAttribute("aria-expanded","false"),e.menu.close(),e.menu.unmount(),e.panel.remove())}closeDisconnectedPopovers(){this.columnMenuPopover&&!this.columnMenuPopover.trigger.isConnected&&this.closeColumnMenu(),this.appearancePopover&&!this.appearancePopover.trigger.isConnected&&this.closeAppearancePopover()}disposeDropdownControls(){var e;for(;this.dropdownDisposers.length>0;)(e=this.dropdownDisposers.pop())==null||e()}}function It(s){return Se.includes(s)}function St(s){return ze.includes(s)}function zt(s){return s.uuid??s.id}function Pt(s){return{id:s.id,uuid:s.uuid,title:s.title,description:"",status:s.status,priority:s.priority,dueDate:At(s.due_date),isCompleted:s.is_completed,goalId:null,goal:null,storyId:null,story:null}}function Lt(){return{id:0,uuid:void 0,title:"",description:"",status:c.Described,priority:p.Medium,dueDate:null,isCompleted:!1,goalId:null,goal:null,storyId:null,story:null}}function At(s){return s?s instanceof Date?Number.isNaN(s.getTime())?null:s.toISOString().slice(0,10):s.slice(0,10):null}function Mt(s){return J.includes(s)}function v(s,e){const t=s.get(e);return typeof t=="string"?t.trim():""}function Nt(s,e){const t=s.get(e);return typeof t=="string"?t:""}function C(s){const e=s.trim();return e.length>0?e:null}class Ot{constructor(e={}){this.root=null,this.store=null,this.view=null,this.subscriptions=new ee,this.runtime=e.runtime??ye();const t=new Le(Ae.apiUrl);this.flowsApi=e.flowsApi??new $e(t);const o=e.goalsApi??new Me(t),i=e.storiesApi??new Ne(t);this.taskRelationCatalog=e.taskRelationCatalog??new Ue({goalsApi:o,storiesApi:i})}mount(e){if(this.root)return;const t=document.createElement("div");t.dataset.module="flows",t.className="h-full w-full",e.appendChild(t),this.root=t;const o=new st(this.flowsApi),i=new Dt(t,this.runtime,{onCreateFlow:r=>o.createFlow(r),onCreateTask:(r,n)=>o.createFlowTask(r,n),onLoadTask:(r,n)=>o.loadFlowTask(r,n),onPatchTask:(r,n,a)=>o.patchFlowTask(r,n,a),onDeleteTask:(r,n)=>o.deleteFlowTask(r,n),taskRelationCatalog:this.taskRelationCatalog,onPatchFlow:(r,n)=>o.patchFlow(r,n),onCreateCurrentFlowFocus:(r,n)=>o.createCurrentFlowFocus(r,n),onPatchFlowFocus:(r,n,a)=>o.patchFlowFocus(r,n,a),onCompleteFlowFocus:(r,n,a)=>o.completeFlowFocus(r,n,a),onReorderFlow:(r,n)=>o.reorderFlowColumns(r,n),onDeleteFlow:r=>o.deleteFlow(r)});this.store=o,this.view=i,this.subscriptions.add(o.state$.subscribe(r=>i.render(r))),this.subscriptions.add(this.runtime.subscribe(()=>{i.render(o.snapshot)})),o.load()}unmount(){var e,t,o;this.subscriptions.unsubscribe(),this.subscriptions=new ee,(e=this.store)==null||e.destroy(),this.store=null,(t=this.view)==null||t.destroy(),this.view=null,(o=this.root)==null||o.remove(),this.root=null}}class Bt{constructor(e={}){this.id="flows",this.app=null,this.runtime=e.runtime??ye()}mount(e){if(this.app)return;const t=new Ot({runtime:this.runtime});t.mount(e),this.app=t}unmount(){var e;(e=this.app)==null||e.unmount(),this.app=null}getAiAssistantSnapshot(){return null}}export{Bt as FlowsModule};
