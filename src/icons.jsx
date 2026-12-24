const m=import.meta.glob('./assets/icons/*.svg',{eager:true,import:'default'});
export const Icon=({n,s=20,className=''})=><img src={m[`./assets/icons/${n}.svg`]} width={s} height={s} className={className} alt="" draggable="false"/>;
