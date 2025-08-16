export const customStyles = {
    control: (base) => ({
      ...base,
      width: "25rem",
      border: "2px solid gray", 
      borderRadius: "8px",         
      minHeight: "50px",           
      boxShadow: "none",           
      '&:hover': {
        borderColor: "#87CEFA",  
      },
    }),
    menu: (base) => ({
      ...base,
      borderRadius: "8px",
      marginTop: "0",
      zIndex: 100,
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isSelected
        ? "#FF69B4"   // Màu nền khi được chọn
        : state.isFocused
        ? "#87CEFA"   // Màu nền khi hover
        : "white",
      color: state.isSelected ? "white" : "#333",
      cursor: "pointer",
    }),
  };