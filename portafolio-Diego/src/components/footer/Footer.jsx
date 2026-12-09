import "./Footer.css"
import mail from '../../assets/mail.svg';

const Footer = () => {
  return (
    <footer className="footer">
        <div className="caja1">

          <p className="p1">
            Contactanos
            0999614822
          </p>
        </div>
        <div className="caja2">

         <img src={mail} className="caja2" alt="mail" />

        </div>
    </footer>
  )
}

export default Footer