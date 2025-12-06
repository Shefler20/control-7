import React, {type ReactNode} from "react";

interface Props {
    type?: 'submit' | 'reset' | 'button';
    text?: string;
    className?: string;
    style?: React.CSSProperties;
    onClick?: React.MouseEventHandler;
    children?: ReactNode;
}

const Button: React.FC<Props> = ({type='button', text, className, style, onClick, children}) => {
    return (
        <button className={className} type={type} style={style} onClick={onClick}>
            {children !== null && children !== undefined ? children : text}
        </button>
    );
};

export default Button;