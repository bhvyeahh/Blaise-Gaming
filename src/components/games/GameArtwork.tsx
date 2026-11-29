import {Cupcake} from './Cupcake';

type ArtworkId = 'number-rush' | 'brain-sync' | 'poison-picks' | 'word-jinx';

/** Small, hand-drawn vector illustrations; decorative because the game is named beside them. */
export function GameArtwork({game}:{game:ArtworkId}) {
 if(game==='poison-picks') return <span className="bb-game-art bb-art-cupcake" aria-hidden="true"><Cupcake/></span>;
 return <svg className="bb-game-art" viewBox="0 0 160 128" fill="none" aria-hidden="true" focusable="false" stroke="#292620" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
 {game==='brain-sync'?<>
   <path d="M80 103c-7 8-21 5-26-5-15 2-26-8-25-22-12-10-12-27 0-36 1-13 13-23 26-22 6-12 22-12 25-1 5-11 21-11 27 1 14-1 25 9 25 22 13 9 13 26 1 36 1 14-10 24-25 22-6 10-20 13-28 5Z" fill="#f6a8b4"/>
   <path d="M80 17v86M55 18c-3 9 4 14 11 15M29 40c12-7 26-1 27 10M29 76c9-7 21-4 26 4M54 98c-1-9 4-17 12-19M65 49c8 3 10 10 7 16M107 18c3 9-4 14-11 15M132 40c-12-7-26-1-27 10M133 76c-9-7-21-4-26 4M108 98c1-9-4-17-12-19M95 49c-8 3-10 10-7 16"/>
   <path d="M42 28c-5 4-8 9-8 13M118 27c5 4 8 9 8 13" stroke="#ffe7e7" strokeWidth="3"/>
   <path d="M12 101c6 5 12 7 19 8m117-8c-6 5-12 7-19 8" stroke="#7950b6"/>
 </>:game==='number-rush'?<>
   <g transform="rotate(-12 57 61)"><rect x="22" y="13" width="70" height="96" rx="10" fill="#fffaf0"/><text x="57" y="76" fill="#292620" stroke="none" fontSize="48" fontWeight="600" textAnchor="middle" fontFamily="Georgia,serif">7</text><path d="M33 25h9m-9 7h5M72 96h9"/></g>
   <g transform="rotate(10 103 66)"><rect x="69" y="18" width="70" height="96" rx="10" fill="#f0b195"/><text x="104" y="82" fill="#292620" stroke="none" fontSize="48" fontWeight="600" textAnchor="middle" fontFamily="Georgia,serif">?</text><path d="M80 31h9m30 70h9"/></g>
 </>:<>
   <rect x="18" y="24" width="66" height="76" rx="10" transform="rotate(-9 51 62)" fill="#fffaf0"/><text x="51" y="80" fill="#292620" stroke="none" fontSize="51" textAnchor="middle" fontFamily="Georgia,serif">A</text>
   <rect x="79" y="28" width="62" height="76" rx="10" transform="rotate(9 110 66)" fill="#e6edbd"/><text x="110" y="81" fill="#292620" stroke="none" fontSize="49" textAnchor="middle" fontFamily="Georgia,serif">a</text>
 </>}
 </svg>;
}
