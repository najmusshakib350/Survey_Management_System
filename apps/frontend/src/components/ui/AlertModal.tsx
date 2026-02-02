import { Grid, Typography } from "@mui/material";
import { IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import Button from "@mui/material/Button";

interface AlertModalProps {
  onClose: () => void;
  message: string;
  onConfirm: () => void;
}

const AlertModal: React.FC<AlertModalProps> = ({
  message,
  onClose,
  onConfirm,
}) => {
  return (
    <Grid
      sx={{
        position: "absolute",
        zIndex: 1001,
        right: "10px",
        top: 0,
        transform: "translate(0, 0)",
        width: {
          xs: "90%",
          sm: "400px",
        },
        backgroundColor: "#fff",
        padding: "20px",
      }}
    >
      <IconButton
        edge="start"
        color="inherit"
        aria-label="close"
        onClick={() => {
          onClose();
        }}
        sx={{
          position: "absolute",
          right: "4px",
          top: "4px",
          backgroundColor: "#FF0000",
          borderRadius: "50px",
          "&:hover": {
            backgroundColor: "#FF0000",
          },
        }}
      >
        <CloseIcon sx={{ color: "#fff", fontSize: "18px" }} />
      </IconButton>
      <Typography
        variant="body1"
        sx={{
          color: "#FF0000",
          fontWeight: "500",
          letterSpacing: 0.8,
          fontSize: "14px",
        }}
      >
        {message}
      </Typography>
      <Grid
        sx={{
          display: "flex",
          columnGap: "6px",
          justifyContent: "end",
          marginTop: "10px",
        }}
      >
        <Button
          variant="contained"
          onClick={() => {
            onClose();
          }}
          className="cursor-pointer"
          sx={{
            backgroundColor: "#3AB451F",
            padding: "2px 20px",
            borderRadius: "12px",
            display: "flex",
            columnGap: "6px",
            alignItems: "center",
            justifyContent: "center",
            textTransform: "capitalize",
          }}
        >
          <Typography
            variant="body1"
            sx={{
              color: "#fff",
              fontWeight: "500",
              letterSpacing: 0.8,
              fontSize: "16px",
            }}
          >
            Cancel
          </Typography>
        </Button>
        <Button
          variant="contained"
          onClick={() => {
            onConfirm();
          }}
          className="cursor-pointer"
          sx={{
            backgroundColor: "#3AB451",
            padding: "2px 20px",
            borderRadius: "12px",
            display: "flex",
            columnGap: "6px",
            alignItems: "center",
            justifyContent: "center",
            textTransform: "capitalize",
          }}
        >
          <Typography
            variant="body1"
            sx={{
              color: "#fff",
              fontWeight: "500",
              letterSpacing: 0.8,
              fontSize: "16px",
            }}
          >
            Confirm
          </Typography>
        </Button>
      </Grid>
    </Grid>
  );
};

export default AlertModal;
