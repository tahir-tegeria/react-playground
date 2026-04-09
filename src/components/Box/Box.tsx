import classes from './Box.module.css';

type BoxType = {
  id: number,
  isClicked: boolean,
  orderNumber: number
}

const Box : React.FC <{onClick : (id: number) => void; order: BoxType} > = (props) => {
  
  const textClass = props.order.isClicked ? classes.visible : classes.notVisible;
  const boxClass = `${classes.box} ${props.order.isClicked ? classes.isFlipped : ''}`;

  return (
    <>
    <button className={boxClass} 
      onClick={() => props.onClick(props.order.id)}
    >
      <h3 className={textClass}>{props.order.orderNumber}</h3>
    </button>
    </>
  )
}

export default Box;