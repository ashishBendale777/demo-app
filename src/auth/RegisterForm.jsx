import React, { useActionState, useState } from "react";
import {
    Box,
    TextField,
    Button,
    Typography,
    Alert,
    CircularProgress,
    Radio,
    RadioGroup,
    FormControlLabel,
    FormControl,
    FormLabel,
    Select,
    MenuItem,
    Checkbox,
    FormGroup,
    Avatar,
} from "@mui/material";
import { useFormStatus } from "react-dom";

const RegisterForm = () => {

    /* ===============================
       FORM ACTION (Business Logic)
       =============================== */
    async function registerUser(prevState, formData) {
        const name = formData.get("name");
        const email = formData.get("email");

        if (!name || !email) {
            return {
                success: false,
                message: "Name and Email are required",
            };
        }

        await new Promise((resolve) => setTimeout(resolve, 1500));

        return {
            success: true,
            message: `User ${name} registered successfully`,
            user: { name, email },
        };
    }

    const [state, formAction] = useActionState(registerUser, {
        success: false,
        message: "",
        user: null,
    });

    /* ===============================
       AVATAR PREVIEW STATE
       =============================== */
    const [avatar, setAvatar] = useState(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            let fileUrl=URL.createObjectURL(file)
            console.log(fileUrl)
            setAvatar(fileUrl);
        }
    };

    /* ===============================
       SUBMIT BUTTON
       =============================== */
    function SubmitButton() {
        const { pending } = useFormStatus();

        return (
            <Button type="submit" variant="contained" fullWidth disabled={pending} sx={{ mt: 2 }}>
                {pending ? <CircularProgress size={24} /> : "Register"}
            </Button>
        );
    }

    return (
        <Box
            component="form"
            action={formAction}
            sx={{
                maxWidth: 450,
                mx: "auto",
                mt: 6,
                p: 3,
                borderRadius: 2,
                boxShadow: 3,
            }}
        >
            <Typography variant="h5" align="center" gutterBottom>
                React 19 + MUI Form
            </Typography>

            {state.message && (
                <Alert severity={state.success ? "success" : "error"} sx={{ mb: 2 }}>
                    {state.message}
                </Alert>
            )}

            {/* NAME */}
            <TextField name="name" label="Full Name" fullWidth required margin="normal" />

            {/* EMAIL */}
            <TextField name="email" label="Email Address" type="email" fullWidth required margin="normal" />

            {/* GENDER RADIO */}
            <FormControl margin="normal">
                <FormLabel>Gender</FormLabel>
                <RadioGroup row name="gender">
                    <FormControlLabel value="male" control={<Radio />} label="Male" />
                    <FormControlLabel value="female" control={<Radio />} label="Female" />
                    <FormControlLabel value="other" control={<Radio />} label="Other" />
                </RadioGroup>
            </FormControl>

            {/* CITY SELECT */}
            <FormControl fullWidth margin="normal">
                <FormLabel>City</FormLabel>
                <Select name="city" defaultValue="">
                    <MenuItem value="">Select City</MenuItem>
                    <MenuItem value="pune">Pune</MenuItem>
                    <MenuItem value="mumbai">Mumbai</MenuItem>
                    <MenuItem value="delhi">Delhi</MenuItem>
                    <MenuItem value="bangalore">Bangalore</MenuItem>
                    <MenuItem value="hyderabad">Hyderabad</MenuItem>
                </Select>
            </FormControl>

            {/* HOBBIES CHECKBOXES */}
            <FormControl margin="normal">
                <FormLabel>Hobbies</FormLabel>
                <FormGroup row>
                    <FormControlLabel control={<Checkbox name="hobbies" value="coding" />} label="Coding" />
                    <FormControlLabel control={<Checkbox name="hobbies" value="gaming" />} label="Gaming" />
                    <FormControlLabel control={<Checkbox name="hobbies" value="music" />} label="Music" />
                    <FormControlLabel control={<Checkbox name="hobbies" value="sports" />} label="Sports" />
                    <FormControlLabel control={<Checkbox name="hobbies" value="travel" />} label="Travel" />
                </FormGroup>
            </FormControl>

            {/* FILE UPLOAD + AVATAR PREVIEW */}
            <Box sx={{ mt: 2, display: "flex", alignItems: "center", gap: 2 }}>
                <Avatar src={avatar} sx={{ width: 64, height: 64 }} />
                <Button variant="outlined" component="label">
                    Upload Photo
                    <input type="file" hidden name="photo" accept="image/*" onChange={handleFileChange} />
                </Button>
            </Box>

            <SubmitButton />
        </Box>
    );
};

export default RegisterForm;
