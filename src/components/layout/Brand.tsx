import logo from '../../../assets/ALZA-logo.png';

export function Brand() {
  // The supplied artwork has a large black margin. Frame the full mark and lettering together.
  return (
    <span className="relative block h-[54px] w-[64px] shrink-0 overflow-hidden mix-blend-multiply dark:mix-blend-screen" aria-hidden="true">
      <img src={logo} alt="" className="absolute w-[175px] max-w-none h-auto left-1/2 top-1/2 -translate-x-1/2 -translate-y-[53.5%] grayscale contrast-125 invert dark:invert-0" />
    </span>
  );
}
