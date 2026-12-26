import { UNIVERSITIES } from '../../data/universities.js';

const UniversityCards = ({ exclude }) => (
  <div className="sites">
    {UNIVERSITIES.filter((u) => u.id !== exclude).map((u) => (
      <a className="site" href={`/${u.id}.html`} key={u.id}>
        <em>{u.place}</em>
        <b>{u.name}</b>
        <span>{u.summary}</span>
      </a>
    ))}
  </div>
);

export default UniversityCards;
