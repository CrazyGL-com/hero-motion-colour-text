import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroReady, type HeroComponentProps } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';

const W: Record<string, string> = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };

function MotionColourTextHero(props: HeroComponentProps & Record<string, any>) {
	const { reducedMotion,
		heading = 'Make it move.', subheading = '',
		spinSpeed = 8, panSpeed = 14, saturation = 90, lightness = 60,
		fontSize = 200, headingFontFamily = 'Inter', headingFontWeight = '800', subColor = '#9aa1ad',
		transparentBackground = false, bgColor = '#0a0c14',
	} = props;
	const weight = W[String(headingFontWeight)] ?? '800';
	useHeroReady(props);
	React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit') return; try { loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] }); } catch { /* */ } }, [headingFontFamily]);

	const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';
	const s = Math.max(20, Math.min(150, saturation));
	const l = Math.max(20, Math.min(95, lightness));
	const stops = [0, 60, 130, 210, 290, 360].map((deg) => `hsl(${deg}, ${s}%, ${l}%) ${(deg / 360) * 100}%`).join(', ');
	const gradient = `conic-gradient(from 0deg at 50% 50%, ${stops})`;

	return (
		<>
			<crazygl-stage style={{ background: transparentBackground ? 'transparent' : bgColor }} />
			<crazygl-content>
				<div className="crazygl-mct-wrap" style={{ fontFamily: ff }}>
					<div className="crazygl-mct-h" style={{
						fontWeight: weight, fontSize: `${Math.max(28, fontSize)}px`,
						backgroundImage: gradient,
						['--cgl-mct-spin' as any]: `${Math.max(0.5, spinSpeed)}s`,
						['--cgl-mct-pan' as any]: `${Math.max(0.5, panSpeed)}s`,
						animationPlayState: reducedMotion ? 'paused' : 'running',
					}}>{heading}</div>
					{String(subheading).trim() ? <div className="crazygl-mct-sub" style={{ color: subColor }}>{subheading}</div> : null}
				</div>
			</crazygl-content>
		</>
	);
}

export default function MotionColourText(props: any) { return <CrazyGLWrapper hero={MotionColourTextHero} metadata={metadata as any} {...props} />; }
export { metadata };
