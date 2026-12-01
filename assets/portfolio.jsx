
    const MOBILE_DEMO_URL = "../zhihui-shuichan-jiaohu-yuanxing/智慧水产设备管理助手/?v=20261130";
    const WEB_DEMO_URL = "../zhihui-shuichan-jiaohu-yuanxing/智慧增殖站综合看板/?v=20261202";
    const MEDIA = [
      {id:"workflow",group:"workflow",title:"Dify Workflow",src:"assets/01_Dify_Workflow_脱敏.png",alt:"智慧水产 AI 助手的 Dify 完整工作流，接口地址已脱敏",caption:"意图分类后进入不同业务分支；知识检索与设备工具调用各自展开。"},
      {id:"rag",group:"rag",title:"知识库与检索配置",src:"assets/02_Dify_RAG检索配置_脱敏.png",alt:"Dify 知识库的高质量索引、Embedding、混合检索与 Rerank 配置",caption:"领域资料经过分段与索引，通过混合检索和 Rerank 选择相关知识片段。"},
      {id:"api",group:"api",title:"设备状态查询",src:"assets/03_业务API_设备状态查询_脱敏.png",alt:"设备 H_P3_PU1 状态查询的实际 Dify 运行记录与回答",caption:"提取设备参数、映射设备 ID、调用已有业务接口，解析返回数据后组织回答。"},
      {id:"not-found",group:"api",title:"设备不存在的分支",src:"assets/03_API_NOT_FOUND_真实截图.png",alt:"查询不存在的 ABC 设备时，Dify 工作流进入 NOT_FOUND 分支",caption:"设备检索为空时进入 NOT_FOUND 分支，明确反馈未找到对应设备。"},
      {id:"water",group:"api",title:"业务数据与水质分析",src:"assets/03_水质分析_脱敏.png",alt:"读取水质业务数据后的分析回答，包含液位、pH 和缺失温度数据的提示",caption:"读取传感器返回数据后分析，并保留数据缺失时无法评估的提示。"},
      {id:"qa",group:"rag",title:"知识问答与引用",src:"assets/02_RAG_知识问答_真实截图.png",alt:"溶解氧知识问答的运行截图，回答保留领域知识库引用",caption:"根据检索上下文解释领域知识，并保留知识来源引用。"},
      {id:"mobile-home",group:"mobile",title:"设备管理助手首页",src:"assets/mobile-ai-assistant/demo-home-20261130.png",alt:"新版智慧水产首页，包含工厂与系统、水质读数、设备列表和待处理告警入口",caption:"首页可按工厂与系统查看水质样例，并直接进入趋势、设备列表和待处理告警。"},
      {id:"mobile-water",group:"mobile",title:"近12小时水质趋势",src:"assets/mobile-ai-assistant/demo-water-20261130.png",alt:"新版水质分析页，展示指标曲线、10分钟采样点、期间统计和AI底栏",caption:"在过去12小时的示例数据中切换指标、查看每10分钟的采样点，并对照最高、最低和平均值。"},
      {id:"dashboard",group:"twin",title:"养殖监控数据驾驶舱",src:"assets/05_渔立方_Dashboard_真实项目.png",alt:"渔立方数字孪生养殖监控 Dashboard，展示水质、鱼情、设备状态与告警",caption:"水质、鱼情、设备与告警的页面信息层级和数据可视化原型。"},
      {id:"twin-scene",group:"twin",title:"数字孪生场景页面",src:"assets/05_渔立方_数字孪生场景_真实项目.png",alt:"渔立方养殖场数字孪生场景页面，部分业务信息已遮盖",caption:"数字孪生场景的页面与交互原型展示。"},
      {id:"video",group:"twin",title:"监控场景与视频界面",src:"assets/05_渔立方_监控画面_真实项目.png",alt:"渔立方养殖设备监控场景画面",caption:"监控场景界面素材，用于视频墙、全屏和轮巡等交互原型展示。"}
      ,{id:"picture-workbench",group:"picture",title:"AI 修图智能体",src:"assets/ai-picture-editor/workbench.png",alt:"AI 修图智能体本机运行画面，蓝调海报位于画布中，周围是编辑工具、图层与 AI 指令面板",caption:"本机运行中的悬浮画布、图层、选区工具与导出入口。"}
    ];
    const FILTERS=[{id:"all",label:"全部证据"},{id:"workflow",label:"工作流"},{id:"rag",label:"知识检索"},{id:"api",label:"业务 API"}];
    MEDIA.push(
      {id:"picture-context",group:"picture",title:"会话、画布与图层上下文",src:"assets/ai-picture-editor/process-context.png?v=steps",alt:"真实会话的1200乘800画布、修订2与底图图层面板",caption:"会话与图层面板实拍。图中为完成翻转后的修订2，下一轮规划将读取这一已保存状态。"},
      {id:"picture-parameters",group:"picture",title:"工具参数与依赖记录",src:"assets/ai-picture-editor/process-parameters.png?v=steps",alt:"真实计划记录展开完整参数，operation为flip_horizontal，depends_on为空",caption:"从已保存的实际计划展开参数：transform_canvas 使用 flip_horizontal；此步骤没有前置依赖。"},
      {id:"picture-export",group:"picture",title:"已保存画面的导出设置",src:"assets/ai-picture-editor/process-export.png?v=steps",alt:"真实导出面板，选择当前画布原尺寸与PNG格式，提供下载PNG入口",caption:"导出面板实拍：当前可见画面为1200×800，选择原尺寸与PNG；导出不包含未采用候选。"},
      {id:"picture-plan",group:"picture",title:"待确认的实际工具计划",src:"assets/ai-picture-editor/process-plan.png?v=paired",alt:"真实运行的待确认水平翻转计划，包含工具名称、等待确认状态及确认执行按钮，画布修订为1",caption:"同一次运行的执行前状态：将水平翻转要求明确为 transform_canvas / flip_horizontal，核对步骤后再确认。此时画布修订为1。"},
      {id:"picture-result",group:"picture",title:"执行完成与画布结果",src:"assets/ai-picture-editor/process-result.png?v=paired",alt:"水平翻转后的真实画布与已完成计划记录",caption:"确认后执行本地翻转，结果保存到会话。此例验证本地编辑链路，不涉及AI生图或云端图片处理。"}
    );
    const ENGINEERING_MEDIA=MEDIA.slice(0,6);
    const mediaById=id=>MEDIA.find(item=>item.id===id);

    function MediaButton({id,onOpen,className="",lazy=true}){
      const item=mediaById(id);
      return <button type="button" className={"evidence-trigger "+className} data-evidence-id={id} aria-haspopup="dialog" aria-label={"放大查看"+item.title} onClick={event=>onOpen(id,event.currentTarget)}><img src={item.src} alt={item.alt} loading={lazy?"lazy":"eager"}/><span className="image-zoom" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5M10.5 8v5m-2.5-2.5h5"/></svg></span></button>;
    }

    function Lightbox({items,index,trigger,onClose,onChange}){
      const dialogRef=React.useRef(null),closeRef=React.useRef(null),closeTimer=React.useRef(null);
      const [closing,setClosing]=React.useState(false),[zoomed,setZoomed]=React.useState(false),[showIndex,setShowIndex]=React.useState(false);
      const item=items[index];
      const mediaRef=React.useRef(null);
      React.useEffect(()=>{setZoomed(false);mediaRef.current?.scrollTo(0,0);},[item.id]);
      React.useEffect(()=>{
        const strip=dialogRef.current?.querySelector('.viewer-thumbnails'),selected=strip?.querySelector('[aria-current=true]');
        if(!strip||!selected)return;
        function center(){if(strip.clientWidth)strip.scrollLeft+=selected.getBoundingClientRect().left-strip.getBoundingClientRect().left-(strip.clientWidth-selected.offsetWidth)/2;}
        const observer=new ResizeObserver(center);observer.observe(strip);center();return()=>observer.disconnect();
      },[item.id,showIndex]);
      React.useEffect(()=>{
        const dialog=dialogRef.current,oldOverflow=document.body.style.overflow;
        document.body.style.overflow="hidden";
        if(!dialog.open)dialog.showModal();
        closeRef.current.focus({preventScroll:true});
        return()=>{
          window.clearTimeout(closeTimer.current);
          if(dialog.open)dialog.close();
          document.body.style.overflow=oldOverflow;
          if(trigger&&trigger.isConnected)trigger.focus({preventScroll:true});
        };
      },[trigger]);
      function requestClose(){
        if(closing)return;
        if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){onClose();return;}
        setClosing(true);
        closeTimer.current=window.setTimeout(onClose,180);
      }
      function change(step){if(!closing&&items.length>1)onChange((index+step+items.length)%items.length);}
      function onKeyDown(event){
        if(zoomed&&event.target===mediaRef.current&&['ArrowLeft','ArrowRight'].includes(event.key))return;
        if(event.key==="ArrowLeft"){event.preventDefault();change(-1);return;}
        if(event.key==="ArrowRight"){event.preventDefault();change(1);return;}
        if(event.key!=="Tab")return;
        const focusable=Array.from(dialogRef.current.querySelectorAll('button:not([disabled]),a[href],[tabindex="0"]')).filter(node=>node.getClientRects().length>0);
        const first=focusable[0],last=focusable[focusable.length-1];
        if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
        else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
      }
      function onBackdropClick(event){
        if(event.target!==event.currentTarget)return;
        const rect=event.currentTarget.getBoundingClientRect();
        if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)requestClose();
      }
      return <dialog id="lightbox-dialog" ref={dialogRef} className={"viewer"+(closing?" is-closing":"")+(showIndex?" index-expanded":"")} aria-modal="true" aria-labelledby="lightbox-title" aria-describedby="lightbox-caption" onCancel={event=>{event.preventDefault();requestClose();}} onClose={onClose} onKeyDown={onKeyDown} onClick={onBackdropClick}>
        <header className="viewer-head"><h2 id="lightbox-title">{item.title}</h2><button type="button" className="viewer-close" ref={closeRef} onClick={requestClose} aria-label="关闭图片查看器">×</button></header>
        <div ref={mediaRef} className={"viewer-media"+(zoomed?" is-zoomed":"")} tabIndex={zoomed?0:undefined} role={zoomed?"region":undefined} aria-label={zoomed?"图片细节，可滚动查看":undefined} onDoubleClick={()=>setZoomed(value=>!value)}><img key={item.id} src={item.src} alt={item.alt}/></div>
        <p className="viewer-caption" id="lightbox-caption">{item.caption}</p>
        {items.length>1&&<><button type="button" className="viewer-index-toggle" aria-expanded={showIndex} aria-controls="viewer-thumbnails" onClick={()=>setShowIndex(value=>!value)}>{showIndex?'收起图片目录':'图片目录 · '+items.length+' 张'}<Icon name={showIndex?'up':'down'}/></button><nav id="viewer-thumbnails" className={'viewer-thumbnails'+(showIndex?' is-open':'')} aria-label="图片目录">{items.map((media,mediaIndex)=><button type="button" key={media.id} aria-current={index===mediaIndex?'true':undefined} aria-label={'查看第'+(mediaIndex+1)+'张：'+media.title} onClick={()=>{if(!closing)onChange(mediaIndex);}}><img src={media.src} alt="" loading="lazy"/><span>{media.title}</span></button>)}</nav></>}
        <div className={"viewer-controls"+(items.length===1?" single":"")}>
          <button type="button" className="button viewer-detail" aria-pressed={zoomed} onClick={()=>setZoomed(value=>!value)}>{zoomed?"适应窗口":"查看细节"}<Icon name="zoom"/></button>
          {items.length>1&&<><div className="viewer-step"><button type="button" className="button" onClick={()=>change(-1)} aria-label="查看上一张图片">← 上一张</button><button type="button" className="button" onClick={()=>change(1)} aria-label="查看下一张图片">下一张 →</button></div><output aria-live="polite" aria-label="当前图片编号">{index+1} / {items.length}</output></>}
          <a className="viewer-original" href={item.src} target="_blank" rel="noopener noreferrer">查看原图 ↗</a>
        </div>
      </dialog>;
    }


    MEDIA.push(
      {id:"web-overview",group:"web",title:"综合看板",src:"assets/web-prototype/overview.png?v=20261202",alt:"智慧增殖站管理系统的综合看板与侧边导航",caption:"从综合看板查看站点运行概况，并进入生产、设备及物料模块。"},
      {id:"web-production",group:"web",title:"生产批次管理",src:"assets/web-prototype/production-batch.png",alt:"生产批次管理页面的查询区和批次列表",caption:"在生产批次页面按条件筛选记录，并查看批次状态。"},
      {id:"web-maintenance",group:"web",title:"维修工单",src:"assets/web-prototype/maintenance-orders.png",alt:"维修工单页面的查询区、状态标签和工单列表",caption:"维修工单按状态流转，验收后可以提交维修经验。"}
    );

    const PROJECTS = [
      {id:"picture",section:"picture-editor",name:"AI 修图智能体",kind:"个人项目 · AI 协作开发",description:"用一句话提出修图要求，核对 AI 计划后再编辑、导出。",technical:"FastAPI 提供接口，Redis 与 ARQ Worker 处理异步任务。",media:"picture-workbench",icon:"image",url:"https://github.com/nigu666/ai-picture-editor",linkLabel:"项目源码"},
      {id:"dify",section:"evidence",name:"智慧水产 AI 助手",kind:"实习实践 · Dify / RAG",description:"水质监测、设备查询与告警处理，配合 AI 助手完成日常值班任务。",technical:"Dify 组织检索与工作流，按问题类型调用知识库或业务接口。",media:"mobile-home",icon:"workflow",url:MOBILE_DEMO_URL,linkLabel:"体验新版移动端"},
      {id:"web",section:"web-detail",name:"智慧增殖站管理系统",kind:"实习实践 · Web 管理端原型",description:"查看站点运行概况，管理生产批次、设备维修与物料出入库。",technical:"梳理业务字段和跨模块流程，统一查询、列表、详情和表单交互。",media:"web-overview",icon:"layout",url:WEB_DEMO_URL,linkLabel:"打开管理系统演示"},
      {id:"twin",section:"twin-detail",name:"数据可视化",kind:"实习实践 · 监控与数字孪生原型",description:"养殖监控、图表交互与数字孪生原型。",technical:"组织水质、设备、告警和监控信息，呈现图表与场景交互。",media:"dashboard",icon:"chart",url:"../zhihui-shuichan-jiaohu-yuanxing/渔立方数据驾驶舱/",linkLabel:"打开数据驾驶舱"}
    ];

    function Icon({name,className=""}){
      const shapes={
        code:<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>,
        arrow:<path d="M6 18 18 6M6 6h12v12"/>,
        down:<path d="M12 4v16m-6-6 6 6 6-6"/>,
        right:<path d="M4 12h16m-6-6 6 6-6 6"/>,
        left:<path d="M20 12H4m6-6-6 6 6 6"/>,
        up:<path d="M12 20V4m-6 6 6-6 6 6"/>,
        mail:<><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></>,
        image:<><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.5"/><path d="m4 17 5-5 4 4 3-3 5 5"/></>,
        workflow:<><rect x="2" y="9" width="6" height="6" rx="2"/><rect x="16" y="2" width="6" height="6" rx="2"/><rect x="16" y="16" width="6" height="6" rx="2"/><path d="M8 12h4V5h4M12 12v7h4"/></>,
        layout:<><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 9h18M9 9v12"/></>,
        chart:<path d="M4 3v17h17M9 15v-4M14 15V7M19 15v-6"/>,
        zoom:<><path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/></>
      };
      return <svg className={"icon "+className} viewBox="0 0 24 24" aria-hidden="true">{shapes[name]||shapes.arrow}</svg>;
    }

    function ExternalLink({href,children,className="button"}){
      return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<Icon name="arrow"/></a>;
    }

    function RunComparison({onOpen}){
      const [position,setPosition]=React.useState(35);
      const before=mediaById('picture-plan'),after=mediaById('picture-result');
      function moveSplit(event){const rect=event.currentTarget.getBoundingClientRect();setPosition(Math.round(Math.max(0,Math.min(100,(event.clientX-rect.left)/rect.width*100))));}
      return <div className="run-comparison">
        <div className="comparison-labels"><span>执行前 · 修订 1</span><span>执行后 · 修订 2</span></div>
        <div className="comparison-images" style={{'--split':position+'%'}} onPointerDown={event=>{if(event.button!==0)return;event.currentTarget.setPointerCapture(event.pointerId);moveSplit(event);}} onPointerMove={event=>{if(event.currentTarget.hasPointerCapture(event.pointerId))moveSplit(event);}} onPointerUp={event=>{if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);}}>
          <div className="comparison-crop comparison-after"><img src={after.src} alt="执行后截图的画布局部：海报已水平翻转" loading="lazy" draggable="false"/></div>
          <div className="comparison-crop comparison-before"><img src={before.src} alt="执行前截图的画布局部：原始海报" loading="lazy" draggable="false"/></div>
          <span className="comparison-divider" aria-hidden="true"><span><Icon name="left"/><Icon name="right"/></span></span>
        </div>
        <label className="comparison-control"><span>拖动对比</span><input type="range" min="0" max="100" value={position} aria-label="前后截图对比分界" aria-valuetext={position===0?'完整显示执行后':position===100?'完整显示执行前':'左侧执行前 '+position+'%，右侧执行后 '+(100-position)+'%'} onChange={event=>setPosition(Number(event.target.value))}/></label>
        <div className="comparison-links"><button type="button" onClick={event=>onOpen(before.id,event.currentTarget)}>放大执行前<Icon name="zoom"/></button><button type="button" onClick={event=>onOpen(after.id,event.currentTarget)}>放大执行后<Icon name="zoom"/></button></div>
      </div>;
    }

    function StepIllustration({media,caption,onOpen}){
      return <figure className="step-illustration"><MediaButton id={media} onOpen={onOpen}/><figcaption>{caption}</figcaption></figure>;
    }

    const JOURNEY_LABELS=['读取画布','规划工具','人工确认','执行编辑','结果导出'];
    function Journey({children}){
      const [active,setActive]=React.useState(0),[expanded,setExpanded]=React.useState(false);
      const container=React.useRef(null),panels=React.Children.toArray(children);
      React.useEffect(()=>{const frame=requestAnimationFrame(()=>window.ScrollTrigger?.refresh());return()=>cancelAnimationFrame(frame);},[active,expanded]);
      function select(index,focus=false){
        setActive(index);
        if(focus)document.getElementById('journey-tab-'+index)?.focus({preventScroll:true});
      }
      function keySelect(event){
        const next={ArrowLeft:Math.max(0,active-1),ArrowRight:Math.min(4,active+1),Home:0,End:4}[event.key];
        if(next!==undefined){event.preventDefault();select(next,true);}
      }
      function advance(step){
        select(active+step);
        const top=container.current.getBoundingClientRect().top;
        if(top<64)container.current.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
      }
      return <div className={'journey-reader'+(expanded?' is-expanded':'')} ref={container}>
        <div className="journey-toolbar"><h3>运行步骤</h3><button type="button" className="journey-mode" aria-expanded={expanded} aria-controls="journey-panels" onClick={()=>{setExpanded(value=>!value);container.current.scrollIntoView({block:'start',behavior:'instant'});}}>{expanded?'收起步骤':'展开全部步骤'}<Icon name={expanded?'up':'down'}/></button></div>
        {!expanded&&<div className="journey-tabs" role="tablist" aria-label="修图运行步骤" onKeyDown={keySelect} style={{'--step':active}}><span className="journey-indicator" aria-hidden="true"/>{JOURNEY_LABELS.map((label,index)=><button type="button" key={label} role="tab" id={'journey-tab-'+index} aria-selected={active===index} aria-controls={'journey-panel-'+index} tabIndex={active===index?0:-1} onClick={()=>select(index)}><span>{String(index+1).padStart(2,'0')}</span>{label}</button>)}</div>}
        <ol id="journey-panels" className="agent-journey">{panels.map((child,index)=>React.cloneElement(child,{id:'journey-panel-'+index,hidden:!expanded&&active!==index,role:expanded?undefined:'tabpanel','aria-labelledby':expanded?undefined:'journey-tab-'+index,tabIndex:expanded?undefined:0}))}</ol>
        {!expanded&&<div className="journey-footer"><button type="button" className="button" disabled={active===0} onClick={()=>advance(-1)}><Icon name="left"/>上一步</button><output aria-live="polite">{String(active+1).padStart(2,'0')} / 05<span className="sr-only"> · {JOURNEY_LABELS[active]}</span></output><button type="button" className="button primary" disabled={active===4} onClick={()=>advance(1)}>{active===4?'已到最后一步':'下一步'}<Icon name="right"/></button></div>}
      </div>;
    }

    function PictureCase({openMedia}){
      return <>
        <header className="case-head reveal-title"><h2><span className="title-phrase">从编辑，</span><span className="title-phrase">到规划与交付。</span></h2></header>
        <div className="case-columns">
          <section className="reveal-copy"><h3>我怎么选布局</h3><p>对比三种方案后，我选了沉浸画布，让图片占据工作台中央。左边放常用工具，右边留给图层和 AI 指令，编辑时可以边看图边操作。</p></section>
          <section className="case-focus reveal-copy" aria-label="工作台布局截图"><MediaButton id="picture-workbench" onOpen={openMedia}/></section>
        </div>
        <section className="agent-story" id="agent-process" aria-labelledby="agent-story-title">
          <header className="case-head reveal-title"><h2 id="agent-story-title">一次水平翻转</h2></header>
          <figure className="outcome-preview" aria-label="同一次水平翻转的前后对比"><RunComparison onOpen={openMedia}/></figure>
          <Journey>
            <li><span className="journey-number">01</span><div><h3>读取画布</h3><p>读取会话、画布版本、图层和选区。启用视觉分析时，模型也会读取合成预览。</p><StepIllustration media="picture-context" caption="截图为修订 2，供下一轮规划读取。" onOpen={openMedia}/></div></li>
            <li><span className="journey-number">02</span><div><h3>生成工具计划</h3><p>模型提出工具与参数，服务端校验参数、依赖与素材归属。</p><StepIllustration media="picture-parameters" caption="运行记录：操作为 flip_horizontal，无依赖步骤。" onOpen={openMedia}/></div></li>
            <li><span className="journey-number">03</span><div><h3>确认执行</h3><p>核对步骤和参数后再执行。确认前不修改画布。</p><StepIllustration media="picture-plan" caption="待确认：0 / 1 步，画布仍为修订 1。" onOpen={openMedia}/></div></li>
            <li><span className="journey-number">04</span><div><h3>执行编辑</h3><p>本地翻转直接保存。生图等异步任务由 Worker 处理；画布版本变化会中止旧计划。</p><StepIllustration media="picture-result" caption="已完成 1 / 1 步，画布更新至修订 2。" onOpen={openMedia}/></div></li>
            <li><span className="journey-number">05</span><div><h3>检查并导出</h3><p>修改可撤销，生成结果可选用。按已保存的画布导出 PNG、JPG 或 ZIP。</p><StepIllustration media="picture-export" caption="本次选择原尺寸 1200 × 800，导出 PNG。" onOpen={openMedia}/></div></li>
          </Journey>
          <details className="agent-details" onToggle={()=>window.ScrollTrigger?.refresh()}><summary>画布变了、执行中断了，会怎样？</summary><div className="agent-detail-grid"><section><h3>版本变化</h3><p>规划和执行绑定画布版本。中途手动修改后，旧计划停止推进，避免用旧上下文继续编辑。</p></section><section><h3>任务中断</h3><p>已提交的图片任务保留编号。符合恢复条件时读取原结果或查询原任务；本地失败步骤回滚后，可明确选择重试该步。</p></section><section><h3>取消与撤销</h3><p>取消会停止后续步骤，已完成的编辑仍保留；已提交的图片任务可能继续。需要恢复画布时使用撤销。</p></section></div></details>
        </section>
        <div className="release-row reveal-copy"><div><h3>本机安装</h3><p id="picture-install-note">Windows x64 · 需 Docker Desktop<br/>云端 AI 需自备阿里云百炼密钥</p></div><ExternalLink className="button primary" href="https://github.com/nigu666/ai-picture-editor/releases/latest">下载 Windows 本机版</ExternalLink><ExternalLink className="text-link" href="https://github.com/nigu666/ai-picture-editor/releases/tag/v0.1.0">版本说明</ExternalLink></div>
        <details className="project-notes" onToggle={()=>window.ScrollTrigger?.refresh()}><summary>使用条件与许可</summary><div><p>作品集不提供在线修图。云端 AI 需要百炼北京地域的模型权限，调用可能产生费用。</p><p>学习参考编程导航 AI 修图智能体教程。自行实现部分采用 MIT 许可，第三方组件按各自许可使用。</p></div></details>
      </>;
    }

    const DIFY_ROUTES=[
      {id:'knowledge',label:'知识问答',media:'qa',title:'什么是溶解氧？',nodes:[
        {title:'识别知识问题',text:'意图分类把这类概念问题送入知识问答分支。此时不需要查设备状态。'},
        {title:'检索领域资料',text:'从已整理的养殖资料中检索相关内容，结合混合检索与重排选择上下文。'},
        {title:'回答并保留引用',text:'根据检索上下文组织解释。右侧运行记录保留知识库引用，可以核对回答依据。'}]},
      {id:'device',label:'设备查询',media:'api',title:'查看设备当前运行状态',nodes:[
        {title:'提取查询条件',text:'识别设备查询意图，提取设备名称或编号，进入设备信息分支。'},
        {title:'匹配后读取设备',text:'将输入映射为已有业务设备 ID，再调用业务接口。匹配不明确时先补齐条件。'},
        {title:'解析返回信息',text:'解析已有接口返回。运行记录展示设备 H_P3_PU1 的状态、电流与运行时间，缺少的在线状态也明确说明。'}]},
      {id:'missing',label:'未找到设备',media:'not-found',title:'查询 ABC 设备当前状态',nodes:[
        {title:'进入设备分支',text:'先识别查询意图，读取并检索设备 ID，不直接编造设备状态。'},
        {title:'检查匹配结果',text:'设备 ID 清洗后进入条件分支。当前查询未找到对应设备，因此不继续读取具体设备信息。'},
        {title:'返回未找到',text:'真实记录最终显示“未找到对应设备”。异常分支到此结束，用户可以核对名称或编号后再查询。'}]},
      {id:'water',label:'水质分析',media:'water',title:'结合传感器返回分析水质',nodes:[
        {title:'读取业务数据',text:'通过已有业务接口读取水质相关传感器数据，将可用指标交给分析步骤。'},
        {title:'区分可用与缺失',text:'这份运行记录包含液位、pH 等数据；温度没有返回，标记为暂无数据。'},
        {title:'有依据地分析',text:'基于已有指标组织分析，对缺失的温度明确表示无法评估，并提示检查数据来源。'}]}
    ];

    function DifyExplorer({openMedia}){
      const [routeIndex,setRouteIndex]=React.useState(0),[nodeIndex,setNodeIndex]=React.useState(0);
      const route=DIFY_ROUTES[routeIndex],node=route.nodes[nodeIndex];
      React.useEffect(()=>{const frame=requestAnimationFrame(()=>window.ScrollTrigger?.refresh());return()=>cancelAnimationFrame(frame);},[routeIndex,nodeIndex]);
      function selectNode(index,focus=false){setNodeIndex(index);if(focus)document.getElementById('route-node-'+index)?.focus({preventScroll:true});}
      function onNodeKey(event){const next={ArrowLeft:Math.max(0,nodeIndex-1),ArrowUp:Math.max(0,nodeIndex-1),ArrowRight:Math.min(2,nodeIndex+1),ArrowDown:Math.min(2,nodeIndex+1),Home:0,End:2}[event.key];if(next!==undefined){event.preventDefault();selectNode(next,true);}}
      return <section id="dify-process" className="dify-explorer" aria-labelledby="dify-process-title">
        <header className="case-head"><h2 id="dify-process-title">顺着问题，看处理分支。</h2></header>
        <div className="route-options" role="group" aria-label="选择问题类型">{DIFY_ROUTES.map((item,index)=><button type="button" key={item.id} aria-pressed={routeIndex===index} onClick={()=>{setRouteIndex(index);setNodeIndex(0);}}><Icon name={item.id==='knowledge'?'workflow':item.id==='water'?'chart':'layout'}/>{item.label}</button>)}</div>
        <div className="route-layout" data-route={route.id}>
          <div className="route-story"><h3>{route.title}</h3><div className="route-nodes" role="tablist" aria-label="处理节点" aria-orientation="vertical" onKeyDown={onNodeKey}>{route.nodes.map((item,index)=><React.Fragment key={item.title}>{index>0&&<Icon name="down"/>}<button id={'route-node-'+index} type="button" role="tab" aria-selected={nodeIndex===index} aria-controls="route-explanation" tabIndex={nodeIndex===index?0:-1} onClick={()=>selectNode(index)}><span>{String(index+1).padStart(2,'0')}</span>{item.title}<Icon name="right"/></button></React.Fragment>)}</div><div id="route-explanation" className="route-explanation" role="tabpanel" aria-labelledby={'route-node-'+nodeIndex} tabIndex="0"><p key={route.id+'-'+nodeIndex}>{node.text}</p></div></div>
          <figure className="route-evidence" key={route.id}><MediaButton id={route.media} onOpen={openMedia}/><figcaption><span>运行记录</span>{mediaById(route.media).title}</figcaption></figure>
        </div>
      </section>;
    }

    function DifyCase({filter,setFilter,visibleMedia,openMedia}){
      return <>
        <header className="case-head reveal-title"><h2><span className="title-phrase">知识问答和业务查询，</span><br className="mobile-break"/><span className="title-phrase">各走对应的流程。</span></h2></header>
        <div className="case-columns">
          <section className="reveal-copy"><h3>我参与</h3><p>整理养殖资料，配置 Dify 和 RAG，处理设备 ID 映射与接口异常。</p></section>
          <section className="reveal-copy"><h3>业务流程</h3><p>知识问答走检索，设备查询走已有接口。下方为历史运行记录。</p></section>
        </div>
        <DifyExplorer openMedia={openMedia}/>
        <div className="evidence-tools"><div className="filters" role="group" aria-label="筛选技术证据">{FILTERS.map(item=><button className="filter" type="button" key={item.id} aria-pressed={filter===item.id} onClick={()=>setFilter(item.id)}>{item.label}</button>)}</div><span className="evidence-count" aria-live="polite">{visibleMedia.length} 项证据</span></div>
        <div className="evidence-grid" key={filter}>{visibleMedia.map(item=><article className="evidence-item" key={item.id}><MediaButton id={item.id} onOpen={openMedia}/><h3>{item.title}</h3></article>)}</div>
        <section className="mobile-section" id="mobile-demo">
          <div className="mobile-copy reveal-copy"><h3>移动端设备管理原型</h3><p>从首页切换工厂和系统，查看近12小时水质趋势、按名称或编号搜索设备，并体验告警处理。公开演示使用示例数据和本地问答。</p><ExternalLink href={MOBILE_DEMO_URL}>体验新版移动端</ExternalLink></div>
          <div className="mobile-visuals"><MediaButton id="mobile-home" onOpen={openMedia}/><MediaButton id="mobile-water" onOpen={openMedia}/></div>
        </section>
      </>;
    }

    function WebCase({openMedia}){
      return <>
        <header className="case-head reveal-title"><h2><span className="title-phrase">把业务关系，</span><span className="title-phrase">整理成</span><span className="title-phrase">能操作的页面。</span></h2></header>
        <div className="case-columns">
          <section className="reveal-copy"><h3>负责内容</h3><ul className="scope-list"><li>参与需求沟通，梳理业务字段与页面关系</li><li>综合看板及设备、生产模块的交互原型</li><li>筛选、分页、抽屉、表单与页面状态联动</li></ul></section>
          <section className="reveal-copy"><h3>联动问题怎么处理</h3><p>针对维修工单与经验库记录不一致的问题，统一业务 ID，补充状态判断和提交校验，让维修记录、经验提交与审核结果能够对应。</p></section>
        </div>
        <div className="business-flow"><h3>异常处理流程</h3><ol><li className="reveal-step">巡检异常</li><li aria-hidden="true"><Icon name="right"/></li><li className="reveal-step">报修</li><li aria-hidden="true"><Icon name="right"/></li><li className="reveal-step">维修工单</li></ol></div>
        <div className="evidence-grid">{MEDIA.filter(item=>item.group==="web").map(item=><article className="evidence-item" key={item.id}><MediaButton id={item.id} onOpen={openMedia}/><h3>{item.title}</h3></article>)}</div>
        <div className="actions"><ExternalLink className="button primary" href={WEB_DEMO_URL}>打开管理系统演示</ExternalLink><ExternalLink href="https://github.com/nigu666/zhihui-shuichan-jiaohu-yuanxing">原型仓库</ExternalLink></div>
      </>;
    }

    function TwinCase({openMedia}){
      return <>
        <header className="case-head reveal-title"><h2><span className="title-phrase">让监控信息</span><span className="title-phrase">更容易找到。</span></h2></header>
        <div className="case-columns">
          <section className="reveal-copy"><h3>负责内容</h3><p>设计驾驶舱和视频墙布局、图表交互及数字孪生场景切换，集中呈现水质、设备与告警。</p></section>
        </div>
        <div className="twin-visuals"><figure className="twin-main"><MediaButton id="dashboard" onOpen={openMedia}/></figure><div className="twin-support"><MediaButton id="twin-scene" onOpen={openMedia}/><MediaButton id="video" onOpen={openMedia}/></div></div>
        <div className="actions"><ExternalLink className="button primary" href="../zhihui-shuichan-jiaohu-yuanxing/渔立方数据驾驶舱/">打开数据驾驶舱</ExternalLink><ExternalLink href="../zhihui-shuichan-jiaohu-yuanxing/渔立方数字孪生养殖系统/">打开监控原型</ExternalLink></div>
      </>;
    }

    function selectedFromHash(){
      let hash=location.hash.slice(1);
      try{hash=decodeURIComponent(hash);}catch{}
      const index=PROJECTS.findIndex(item=>hash===item.section||hash==="work="+item.id);
      const saved=PROJECTS.findIndex(item=>item.id===new URLSearchParams(location.search).get("project"));
      return index<0?Math.max(0,saved):index;
    }

    function ReadingTools(){
      const bar=React.useRef(null),[showTop,setShowTop]=React.useState(false);
      React.useEffect(()=>{
        let frame=0;
        function update(){
          frame=0;
          const distance=document.documentElement.scrollHeight-innerHeight;
          bar.current?.style.setProperty('--progress',distance>0?Math.min(1,Math.max(0,scrollY/distance)):0);
          setShowTop(scrollY>innerHeight*.8);
        }
        function schedule(){if(!frame)frame=requestAnimationFrame(update);}
        const observer=new ResizeObserver(schedule);observer.observe(document.body);
        window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);update();
        return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);};
      },[]);
      return <><div className="reading-progress" ref={bar} aria-hidden="true"/><a className={"back-top"+(showTop?" is-visible":"")} href="#profile" aria-label="返回顶部" title="返回顶部" tabIndex={showTop?0:-1}><Icon name="up"/></a></>;
    }

    function SectionNav({project}){
      const items=[{id:'case-study',label:'项目介绍'},...(project==='picture'?[{id:'agent-process',label:'运行图解'}]:project==='dify'?[{id:'dify-process',label:'处理分支'}]:[]),{id:'skills',label:'技术实践'},{id:'contact',label:'联系'}];
      const [active,setActive]=React.useState('case-study');
      React.useEffect(()=>{
        let frame=0;
        function update(){
          frame=0;let current=items[0].id;
          for(const item of items){const node=document.getElementById(item.id);if(node&&node.getBoundingClientRect().top<=150)current=item.id;}
          if(scrollY+innerHeight>=document.documentElement.scrollHeight-8){
            const anchored=items.find(item=>'#'+item.id===location.hash);
            const top=anchored?document.getElementById(anchored.id)?.getBoundingClientRect().top:-1;
            current=anchored&&top>=0&&top<innerHeight?anchored.id:'contact';
          }
          setActive(current);
        }
        function schedule(){if(!frame)frame=requestAnimationFrame(update);}
        const resize=new ResizeObserver(schedule);resize.observe(document.body);
        window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);window.addEventListener('hashchange',schedule);update();
        return()=>{cancelAnimationFrame(frame);resize.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);window.removeEventListener('hashchange',schedule);};
      },[project]);
      return <nav className="section-nav" aria-label="页面章节"><span className="section-project">{PROJECTS.find(item=>item.id===project).name}</span><div>{items.map(item=><a key={item.id} href={'#'+item.id} aria-current={active===item.id?'location':undefined}>{item.label}</a>)}</div></nav>;
    }

    function App(){
      const [selected,setSelected]=React.useState(selectedFromHash),[direction,setDirection]=React.useState(1);
      const [filter,setFilter]=React.useState("all"),[lightbox,setLightbox]=React.useState(null);
      const scope=React.useRef(null),initial=React.useRef(true);
      const touchStart=React.useRef(null),suppressClickUntil=React.useRef(0);
      const project=PROJECTS[selected];
      const picture=project.id==="picture";
      const cover=mediaById(picture?"picture-plan":project.media);
      const visibleMedia=filter==="all"?ENGINEERING_MEDIA:ENGINEERING_MEDIA.filter(item=>item.group===filter);

      function selectProject(index,focus=false){
        if(index!==selected){setDirection(index>selected?1:-1);setSelected(index);setFilter("all");}
        const url=new URL(location.href);
        url.searchParams.set("project",PROJECTS[index].id);
        url.hash="catalog";
        history.replaceState(null,"",url);
        if(focus)document.getElementById("project-tab-"+PROJECTS[index].id)?.focus({preventScroll:true});
      }
      function stepProject(step){
        const next=(selected+step+PROJECTS.length)%PROJECTS.length;
        selectProject(next);setDirection(step);
      }
      function startSwipe(event){
        suppressClickUntil.current=0;
        const touch=event.touches.length===1?event.touches[0]:null;
        touchStart.current=touch&&!event.target.closest('.stage-step,.stage-zoom')?{x:touch.clientX,y:touch.clientY}:null;
      }
      function finishSwipe(event){
        const start=touchStart.current;touchStart.current=null;
        if(!start||!event.changedTouches.length)return;
        const touch=event.changedTouches[0],dx=touch.clientX-start.x,dy=touch.clientY-start.y;
        if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5){suppressClickUntil.current=Date.now()+500;stepProject(dx<0?1:-1);}
      }
      function onProjectKey(event){
        let next;
        if(event.key==="ArrowRight")next=(selected+1)%PROJECTS.length;
        if(event.key==="ArrowLeft")next=(selected-1+PROJECTS.length)%PROJECTS.length;
        if(event.key==="Home")next=0;
        if(event.key==="End")next=PROJECTS.length-1;
        if(next!==undefined){event.preventDefault();selectProject(next,true);}
      }
      function openMedia(id,trigger){
        const item=mediaById(id);
        const items=ENGINEERING_MEDIA.some(media=>media.id===id)?(visibleMedia.some(media=>media.id===id)?visibleMedia:ENGINEERING_MEDIA):MEDIA.filter(media=>media.group===item.group);
        setLightbox({items,index:items.findIndex(media=>media.id===id),trigger});
      }
      React.useEffect(()=>{
        const onHash=()=>{
          const hash=location.hash.slice(1);
          const index=PROJECTS.findIndex(item=>hash===item.section||hash==="work="+item.id);
          if(index>=0){setSelected(index);setFilter("all");}
        };
        window.addEventListener("hashchange",onHash);
        return()=>window.removeEventListener("hashchange",onHash);
      },[]);
      React.useEffect(()=>{
        const legacy=location.hash==="#work="+project.id;
        if(initial.current&&(legacy||location.hash==="#"+project.section)){
          if(legacy){
            const url=new URL(location.href);
            url.searchParams.set("project",project.id);
            url.hash=project.section;
            history.replaceState(history.state,"",url);
          }
          document.getElementById(project.section)?.scrollIntoView({block:"start",behavior:"instant"});
        }
        initial.current=false;
      },[selected]);
      React.useEffect(()=>{
        if(!window.gsap||!window.ScrollTrigger)return;
        gsap.registerPlugin(ScrollTrigger);
        const mm=gsap.matchMedia();
        mm.add({desktop:"(min-width: 761px)",mobile:"(max-width: 760px)",reduce:"(prefers-reduced-motion: reduce)"},context=>{
          if(context.conditions.reduce)return;
          const ctx=gsap.context(()=>{
            gsap.to(".stage-screen",{scale:.84,y:context.conditions.desktop?52:24,ease:"none",scrollTrigger:{trigger:".stage",start:"top top",end:context.conditions.desktop?"+=340":"+=190",scrub:true}});
            gsap.utils.toArray(".reveal-title").forEach(node=>gsap.from(node,{y:18,opacity:0,duration:.48,ease:"power3.out",scrollTrigger:{trigger:node,start:"top 94%",once:true}}));
            gsap.utils.toArray(".reveal-copy").forEach(node=>gsap.from(node,{opacity:0,duration:.45,ease:"power2.out",scrollTrigger:{trigger:node,start:"top 94%",once:true}}));
            gsap.utils.toArray(".reveal-step").forEach((node,index)=>gsap.from(node,{x:-18,opacity:0,duration:.42,delay:index%3*.06,ease:"power3.out",scrollTrigger:{trigger:node,start:"top 95%",once:true}}));
          },scope);
          return()=>ctx.revert();
        });
        return()=>mm.revert();
      },[selected]);
      React.useEffect(()=>{const frame=requestAnimationFrame(()=>window.ScrollTrigger?.refresh());return()=>cancelAnimationFrame(frame);},[filter]);
      React.useEffect(()=>{let active=true;document.fonts.ready.then(()=>{if(active)window.ScrollTrigger?.refresh();});return()=>{active=false;};},[]);

      return <>
        <div id="page-shell" ref={scope} data-project={project.id}>
          <div className="page-atmosphere" aria-hidden="true">{PROJECTS.map((item,index)=><span key={item.id} className={"ambience ambience-"+item.id+(index===selected?" is-current":"")}/>)}</div>
          <ReadingTools/>
          <a className="skip-link" href="#catalog">跳到作品</a>
          <div className="wrap">
            <header className="masthead" id="profile">
              <a className="identity" href="#profile" aria-label="雷雨天，返回顶部"><div><h1>雷雨天<span className="name-dot" aria-hidden="true">.</span></h1><p className="role">AI 应用开发</p></div></a>
              <nav className="quick-links" aria-label="主导航"><a href="#catalog">作品</a><a href="#skills">技术与实践</a><a href="#contact">联系<Icon name="right"/></a></nav>
              <p className="school">武汉轻工大学 · 软件工程 · 2027 届</p>
            </header>
            <main>
              <section className="showcase" id="catalog" aria-label="作品放映厅">
                <div id="showcase-panel" role="tabpanel" aria-labelledby={"project-tab-"+project.id} tabIndex="0">
                  <div className={"stage stage-"+project.id} onTouchStart={startSwipe} onTouchEnd={finishSwipe} onTouchCancel={()=>{touchStart.current=null;}} onTouchMove={event=>{if(event.touches.length!==1)touchStart.current=null;}}>
                    <button type="button" className="stage-screen" aria-label={"放大查看"+cover.title} aria-haspopup="dialog" onClick={event=>{if(Date.now()<suppressClickUntil.current){event.preventDefault();return;}openMedia(cover.id,event.currentTarget);}}>
                      {picture ? <>
                        <span className="picture-cover-canvas"><img src={cover.src} alt="" fetchPriority="high" draggable="false"/></span>
                        <span className="picture-cover-plan"><img src={cover.src} alt="" draggable="false"/></span>
                      </> : project.id === "dify" ? (
                        <span className="stage-mobile-shots">
                          {[cover, mediaById("mobile-water")].map(item => <img key={item.id} src={item.src} alt={item.alt} draggable="false"/>)}
                        </span>
                      ) : <img className="stage-artwork" style={{"--enter-x":direction*28+"px"}} key={project.id} src={cover.src} alt={cover.alt} fetchPriority="high" draggable="false"/>}
                    </button>
                    <button type="button" className="stage-step stage-previous" aria-label="上一个作品" onClick={()=>stepProject(-1)}><Icon name="left"/></button>
                    <button type="button" className="stage-step stage-next" aria-label="下一个作品" onClick={()=>stepProject(1)}><Icon name="right"/></button>
                    <button type="button" className="stage-zoom" onClick={event=>openMedia(cover.id,event.currentTarget)} aria-label={"放大"+project.name+"画面"} title="放大画面"><Icon name="zoom"/>{picture&&<span>放大画面</span>}</button>
                    <output className="stage-position" aria-label="当前作品" aria-live="polite"><span>{String(selected+1).padStart(2,'0')}</span><span aria-hidden="true"> / </span><span>{String(PROJECTS.length).padStart(2,'0')}</span><span className="sr-only"> · {project.name}</span></output>
                  </div>
                  <div className="project-caption" key={project.id}><h2 id="current-project">{project.name}</h2><div className="project-description"><p>{project.description}</p></div><a className="button primary project-cta" href={"#"+project.section}>查看项目<Icon name="down"/></a></div>
                </div>
                <div className="project-picker" role="tablist" aria-label="选择作品" style={{"--active":selected,"--column":selected%2,"--row":Math.floor(selected/2)}} onKeyDown={onProjectKey}>
                  <span className="picker-indicator" aria-hidden="true"/>
                  {PROJECTS.map((item,index)=><button type="button" className="project-entry" id={"project-tab-"+item.id} key={item.id} role="tab" aria-label={item.name} aria-selected={index===selected} aria-controls="showcase-panel" tabIndex={index===selected?0:-1} onClick={()=>selectProject(index)}><img className="project-preview" src={mediaById(item.media).src} alt=""/><span className="project-entry-copy"><span className="project-entry-name">{item.name}</span><span className="project-entry-short">{["AI 修图","水产 AI","Web 原型","数据可视化"][index]}</span><Icon name={item.icon}/></span></button>)}
                </div>
              </section>

              <SectionNav project={project.id}/>
              <article className="case-study" id="case-study" aria-label={project.name+"项目详情"}><div id={project.section} key={project.id}>
                <div className="case-top"><p>{project.name}</p><ExternalLink className="text-link" href={project.url}>{project.linkLabel}</ExternalLink></div>
                {project.id==="picture"&&<PictureCase openMedia={openMedia}/>}
                {project.id==="dify"&&<DifyCase filter={filter} setFilter={setFilter} visibleMedia={visibleMedia} openMedia={openMedia}/>}
                {project.id==="web"&&<WebCase openMedia={openMedia}/>}
                {project.id==="twin"&&<TwinCase openMedia={openMedia}/>}
              </div></article>

              <section className="expertise" id="skills" aria-labelledby="skills-title"><header className="reveal-title"><h2 id="skills-title">技术与实践</h2></header><div className="skill-rows">
                <article className="skill-row reveal-copy"><h3>修图工作台</h3><p>React / Konva 画布、LangGraph 规划、FastAPI 接口与 Redis 异步任务。</p></article>
                <article className="skill-row reveal-copy"><h3>业务 AI 助手</h3><p>Dify 工作流、RAG 知识检索与业务 API 集成。</p></article>
                <article className="skill-row reveal-copy"><h3>交互原型</h3><p>表单与状态联动、图表交互、业务页面迁移。</p></article>
              </div></section>
              <section className="contact" id="contact" aria-labelledby="contact-title"><h2 id="contact-title">聊聊项目，<br/>也聊聊机会。</h2><div className="contact-links"><a className="contact-email" title="打开默认邮件应用" href="mailto:3077602965@qq.com?subject=AI%E5%BA%94%E7%94%A8%E5%B7%A5%E7%A8%8B%E5%B8%88%E4%BD%9C%E5%93%81%E9%9B%86%E8%81%94%E7%B3%BB"><Icon name="mail"/>3077602965@qq.com</a><div className="contact-more"><ExternalLink className="contact-other" href="https://github.com/nigu666">GitHub 主页</ExternalLink><ExternalLink className="contact-other" href="../zhihui-shuichan-jiaohu-yuanxing/">更多交互作品</ExternalLink></div></div></section>
            </main>
            <footer className="footer"><span>雷雨天 · AI 应用开发</span><a href="#profile">返回顶部<Icon name="up"/></a></footer>
          </div>
        </div>
        {lightbox&&<Lightbox items={lightbox.items} index={lightbox.index} trigger={lightbox.trigger} onClose={()=>setLightbox(null)} onChange={index=>setLightbox(current=>({...current,index}))}/>}
      </>;
    }
    ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
