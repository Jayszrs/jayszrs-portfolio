import {Composition} from 'remotion';
import {Film,filmSchema} from './Composition';
import {StudioFilm} from './StudioFilm';
import {OrangeGallery} from './OrangeGallery';
import {Reference54} from './Reference54';
import {PortfolioTour} from './PortfolioTour';

export const RemotionRoot = () => (
  <>
    <Composition id="JayLandscape" component={Film} schema={filmSchema}
      width={1920} height={1080} fps={30} durationInFrames={900}
      defaultProps={{name:'Jaelani',handle:'@jayszrs'}}/>
    <Composition id="PortfolioTour" component={PortfolioTour}
      width={1920} height={1080} fps={30} durationInFrames={1620}/>
    <Composition id="Reference54" component={Reference54} width={1920} height={1080} fps={30} durationInFrames={1620}/>
    <Composition id="OrangeGallery" component={OrangeGallery} width={1920} height={1080} fps={30} durationInFrames={1620}/>
    <Composition id="OrangeGalleryPortrait" component={OrangeGallery} width={1080} height={1920} fps={30} durationInFrames={1620}/>
    <Composition id="StudioFilm" component={StudioFilm} width={1920} height={1080} fps={30} durationInFrames={1620}/>
    <Composition id="StudioFilmPortrait" component={StudioFilm} width={1080} height={1920} fps={30} durationInFrames={1620}/>
  </>
);
