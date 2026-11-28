import { handleRouteClick } from '../utils/navigation';

const RouteLink = ({ to, children, className = '', ...props }) => (
  <a href={to} className={className} {...props} onClick={(event) => handleRouteClick(event, to)}>
    {children}
  </a>
);

export default RouteLink;
