import React, { useState } from "react";
import {
  Box,
  Button,
  Typography,
  Modal,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
} from "@mui/material";
import { User } from "../../types/user";
import { useUserList } from "../../hooks/useUserList";
import { useAddUser } from "../../hooks/useAddUser";

const UserManagement: React.FC = () => {
  // User state
  //const [users, setUsers] = useState<User[]>([]);

  // Modal state
  const [open, setOpen] = useState(false);
  const [newUser, setNewUser] = useState<User>({
    firstName: "",
    lastName: "",
    email: "",
  });

  const {
    data: users,
    isLoading: isLoadingUsers,
    refetch: refetchUsers,
  } = useUserList();

  const { mutateAsync: addUser, isPending: isAddingUser } =
    useAddUser(refetchUsers);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setNewUser({ firstName: "", lastName: "", email: "" });
  };

  // Handle adding a new user
  const handleAddUser = async () => {
    await addUser(newUser);
    handleClose();
  };

  return (
    <Box>
      <Box
        sx={{
          px: 4,
          mt: 5,
          mb: 2,
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <Typography variant="h4" gutterBottom>
          User Management
        </Typography>
        <Button variant="contained" onClick={handleOpen}>
          Add New User
        </Button>
      </Box>

      {/* Loading Spinner */}
      {isLoadingUsers ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        /* User Table */
        <TableContainer component={Paper} sx={{ mt: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Full Name</TableCell>
                <TableCell>Email</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users?.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>{`${user.firstName} ${user.lastName}`}</TableCell>
                  <TableCell>{user.email}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Add User Modal */}
      <Modal open={open} onClose={handleClose}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" mb={2}>
            Add New User
          </Typography>
          <TextField
            fullWidth
            label="First Name"
            value={newUser.firstName}
            onChange={(e) =>
              setNewUser({ ...newUser, firstName: e.target.value })
            }
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Last Name"
            value={newUser.lastName}
            onChange={(e) =>
              setNewUser({ ...newUser, lastName: e.target.value })
            }
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            sx={{ mb: 2 }}
          />
          <Button
            variant="contained"
            fullWidth
            onClick={handleAddUser}
            loading={isAddingUser}
            loadingPosition="start"
            disabled={!newUser.firstName || !newUser.lastName || !newUser.email}
          >
            OK
          </Button>
        </Box>
      </Modal>
    </Box>
  );
};

export default UserManagement;
