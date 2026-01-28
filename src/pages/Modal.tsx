

type Props = {
    message : string;
    visible : boolean;
}

export default function Modal({message , visible}: Props) {
    if(!visible){
        return null;
    }

    return (
    <div
        style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        }}
    >
        <div
        style={{
          backgroundColor: "white",
          padding: "25px 35px",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          fontSize: "20px",
          fontWeight: "bold",
        }}
      >
        {message}
      </div>
    </div>
    );
}