import React from 'react';
import { useId } from "react";
import type { SVGProps } from "react";
const UpSvg = (props: SVGProps<SVGSVGElement>) => {
    const id = useId();
    return (<svg xmlns={"http://www.w3.org/2000/svg"} width={"1em"} height={"1em"} viewBox={"0 0 24 24"} fill={"none"} aria-hidden={"true"} focusable={"false"} {...props}><path d={"M7 17L17 7M17 7H8M17 7V16"} stroke={"#000000"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} /></svg>);
}

export default UpSvg;

