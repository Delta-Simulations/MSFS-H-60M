import React, { useEffect, useRef } from 'react';
import { useMapData } from '../../../Common/MapDataProvider';
import { useSimVar } from '../../../Hooks/simVars';

export const Dev_Page = () => {
	
	const [heliSAS_controls_fcpSAS] = useSimVar("L:heliSAS_controls_fcpSAS", "bool");
	const [heliSAS_controls_fcpHDG] = useSimVar("L:heliSAS_controls_fcpHDG", "bool");
	const [heliSAS_controls_fcpNAV] = useSimVar("L:heliSAS_controls_fcpNAV", "bool");
	const [heliSAS_controls_fcpALT] = useSimVar("L:heliSAS_controls_fcpALT", "bool");
	const [heliSAS_controls_fcpSPD] = useSimVar("L:heliSAS_controls_fcpSPD", "bool");
	const [heliSAS_controls_fcpVRT] = useSimVar("L:heliSAS_controls_fcpVRT", "bool");
	const [heliSAS_controls_doFFB] = useSimVar("L:heliSAS_controls_doFFB", "bool");
	const [heliSAS_controls_doSprings] = useSimVar("L:heliSAS_controls_doSprings", "bool");
	const [heliSAS_controls_FTRonPress] = useSimVar("L:heliSAS_controls_FTRonPress", "bool");
	const [heliSAS_controls_FTRonRelease] = useSimVar("L:heliSAS_controls_FTRonRelease", "bool");

	return (

		<g >


			<text
				x="1008"
				y="541"
				fontSize={19.5}
				className="readouts"
				textAnchor="end"
			>
				ADMIN LOGIN
			</text>

	<text x="20" y="151" fontSize={17} className="readouts" textAnchor="start">
	<tspan x="20" dy="0">heliSAS_controls_fcpSAS : {heliSAS_controls_fcpSAS}</tspan>
	<tspan x="20" dy="1.2em">heliSAS_controls_fcpHDG : {heliSAS_controls_fcpHDG}</tspan>
	<tspan x="20" dy="1.2em">heliSAS_controls_fcpNAV : {heliSAS_controls_fcpNAV}</tspan>
	<tspan x="20" dy="1.2em">heliSAS_controls_fcpALT : {heliSAS_controls_fcpALT}</tspan>
	<tspan x="20" dy="1.2em">heliSAS_controls_fcpSPD : {heliSAS_controls_fcpSPD}</tspan>
	<tspan x="20" dy="1.2em">heliSAS_controls_fcpVRT : {heliSAS_controls_fcpVRT}</tspan>
	<tspan x="20" dy="1.2em">heliSAS_controls_doFFB : {heliSAS_controls_doFFB}</tspan>
	<tspan x="20" dy="1.2em">heliSAS_controls_doSprings : {heliSAS_controls_doSprings}</tspan>
	<tspan x="20" dy="1.2em">heliSAS_controls_FTRonPress : {heliSAS_controls_FTRonPress}</tspan>
	<tspan x="20" dy="1.2em">heliSAS_controls_FTRonRelease : {heliSAS_controls_FTRonRelease}</tspan>

	</text>





		</g>
	);
};