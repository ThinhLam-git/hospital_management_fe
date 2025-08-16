export const Input = (props) => {
    return (
        <div className="ml-4 mt-1">
            <label
                htmlFor={`Input${props.label}`}
                className="block text-md 
                    font-medium text-gray-900 
                    hover:bg-opacity-35"
            >
                {props.label}
            </label>
            <textarea
                type={props.type}
                id={`Input${props.label}`}
                name={props.name}
                value={props.value}
                className={`${props.classname} 
                    block text-sm 
                    text-gray-900 rounded-lg border border-gray-300 
                    focus:ring-blue-500 focus:border-green-600 `}
                placeholder={props.placeholder}
                onChange={props.onchange}
            >
            </textarea>
        </div>
    );
};
