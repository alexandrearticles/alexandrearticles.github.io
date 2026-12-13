// Components available in every .mdx article without an import line.
import Figure from './Figure.astro';
import PullQuote from './PullQuote.astro';
import FigureRow from './FigureRow.astro';
import Callout from './Callout.astro';
import AiBox from './AiBox.astro';
import SourceList from './SourceList.astro';
import AircraftTimeline from './AircraftTimeline.astro';
import NoBareImage from './NoBareImage.astro';

export const mdxComponents = { Figure, FigureRow, PullQuote, Callout, AiBox, SourceList, AircraftTimeline, img: NoBareImage };
