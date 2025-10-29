import Image from "../atom/Image";
import Price from "../atom/Price";
import Title from "../atom/Title";

const product = (props) => {
  return (
    <article
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <Image {...props} />
      <Title {...props} />
      <Price {...props} />
    </article>
  );
};

export default product;
