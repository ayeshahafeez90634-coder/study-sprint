interface FlapDigitProps {
  value: string;
}


function FlapDigit({ value }: FlapDigitProps) {

  return (
    <div className="flap-digit">
      {value}
    </div>
  );

}


export default FlapDigit;