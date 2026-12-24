import { SOURCES } from '../../data/whyAustria.js';

const SourceLink = ({ id }) => {
  const [name, url] = SOURCES[id];
  return <a className="source" href={url} target="_blank" rel="noreferrer">{name}</a>;
};

export default SourceLink;
