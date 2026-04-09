import { useEffect, useState } from "react";
import Box from "../components/Box/Box";
import classes from './GameSection.module.css'

const GameSection = () => {

  type BoxType = {
    id: number,
    isClicked: boolean,
    orderNumber: number
  }

  const initialBoxes: BoxType[] = Array.from({ length: 9 }, (_, i) => ({
    id: i + 1,
    isClicked: false,
    orderNumber: 0
  }));

  const [boxes, setBoxes] = useState<BoxType[]>(initialBoxes);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleOrder = (id: number) => {
    setBoxes((prevBoxes) => {
      if(isAnimating) {return prevBoxes};
      let clickedBox = prevBoxes.find(box => box.id === id);
      if(!clickedBox ){return prevBoxes};

      if(clickedBox.isClicked){
        const orderOfRemovedBox = clickedBox.orderNumber;
        return prevBoxes.map(box => {
          if(box.id === id){
            return{
              ...box,
              isClicked : false,
              orderNumber : 0
            }
          }

          if(box.orderNumber > orderOfRemovedBox){
            return {
              ...box,
              orderNumber: box.orderNumber -1
            }
          }

          return box;
        });
      }

    const nextOrder = prevBoxes.filter(b => b.isClicked).length ;
      return prevBoxes.map(box => {
        if(box.id === id){
          return {
            ...box,
            isClicked : true,
            orderNumber: nextOrder +1
          };
        }
        return box;
      });
    });
  };

  useEffect(()=> {
    const clickedBoxes =  boxes.filter(box => box.isClicked === true);

    if(clickedBoxes.length === boxes.length ){
      setIsAnimating(true);

      const sorted = [...clickedBoxes].sort(
        (a, b) => b.orderNumber - a.orderNumber 
      );

      sorted.forEach((box, index )=> {
        setTimeout(()=> {
          setBoxes((prev) => {
            return prev.map(b => {
              if(b.id === box.id){
                return{
                  ...b, isClicked: false, orderNumber: 0
                }
              }else{
                return b;
              }
              
            });
            
          });
          if(index === sorted.length -1 ){
            setIsAnimating(false);
          }
        }, (index+1) * 3000)
      });
    }
  }, [boxes]);

  return (
    <>
    <h2>Game</h2>
    <div className={classes.grid} >
      {boxes.map((box)=>
        <Box key={box.id}
          onClick={() => handleOrder(box.id)}
          order = {box} 

        />
      )}
    </div>
    </>
    

  )
}

export default GameSection;