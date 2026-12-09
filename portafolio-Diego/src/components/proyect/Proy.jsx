import './Proy.css';

import portfolio1 from '../../assets/portfolio1.jpg';
import portfolio2 from '../../assets/portfolio2.jpg';
import portfolio3 from '../../assets/portfolio3.jpg';

const Proy = () => {
  return (
    <div className="proy">
        <div className="div1">
            <figure className="figura1">
                        <img src={portfolio1} className="figura1" alt="p1" />
        </figure>
        <p className="p2">
            portafolio1
        </p>

        </div>
        <div className="div2">
            <figure className="figura2">
                        <img src={portfolio2} className="figura2" alt="p2" />
        </figure>
        <p className="p3">
            portafolio2
        </p>

        </div>
        
        <div className="div3">
            <figure className="figura3">
                        <img src={portfolio3} className="figura3" alt="p3" />
        </figure>
        <p className="p3">
            portafolio3
        </p>

        </div>
        
    </div>
  )
}

export default Proy