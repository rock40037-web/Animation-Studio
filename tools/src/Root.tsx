import React from 'react';
import {Composition} from 'remotion';

const MainComposition: React.FC = () => (
  <div style={{
    width: '100%', height: '100%', display: 'flex', alignItems: 'center',
    justifyContent: 'center', flexDirection: 'column', background: '#07111f',
    color: '#dff7ff', fontFamily: 'Arial, sans-serif'
  }}>
    <div style={{fontSize: 54, fontWeight: 700}}>RAHUL ANIMATION STUDIO</div>
    <div style={{fontSize: 26, color: '#54d7ff', marginTop: 24}}>
      Remotion render engine ready
    </div>
  </div>
);

export const Root: React.FC = () => (
  <Composition id="MainComposition" component={MainComposition}
    durationInFrames={150} fps={30} width={720} height={1280} />
);
