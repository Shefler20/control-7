import React from "react";

interface Props {
    totalPrice: number
}

const SumTotalPrice: React.FC<Props> = ({totalPrice}) => {
    return (
        <div>Total Price: <strong>{totalPrice}</strong></div>
    );
};

export default SumTotalPrice;