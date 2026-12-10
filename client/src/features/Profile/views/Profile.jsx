import { useState } from "react";
import Button from "../../../shared/components/Button";
import Input from "../../../shared/components/Input";
import styled from "styled-components";
import useFetchUser from "../hooks/useFetchUser";
import Spinner from "../../../shared/components/Spinner";
import { APIStatic } from "../../../shared/utils/constants";
import useUpdateProfile from "../hooks/useUpdateProfile";
import useUpdatePassword from "../hooks/useUpdatePassword";

const StyledProfile = styled.div`
    display: flex;
    justify-content: center;
    margin: 3rem 0;
`;

const ProfileSection = styled.div`
    background-color: var(--color-neutral-800);
    max-width: 90rem;
    width: 100%;
    border: 1px solid var(--color-border-strong);
    border-radius: 1rem;
    padding: 2rem 4rem;
`;

const FormImageName = styled.form`
    display: flex;
    flex-direction: column;
    gap: 2rem;
    margin-bottom: 3.2rem;

    & button {
        margin-left: auto;
    }

    & img {
        border: 3px solid var(--white);
        border-radius: 50%;
        width: 20rem;
        height: 20rem;
    }
`;

const FormImage = styled.div`
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
`;

const FormField = styled.div`
    margin-bottom: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    & label {
        color: #fff;
        font-size: 1.6rem;
        font-weight: 500;
    }
`;

const FormPassword = styled.form`
    display: flex;
    flex-direction: column;
    gap: 2rem;

    & button {
        margin-left: auto;
    }
`;

const AccountActions = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;

    margin-top: 3rem;
`;

const ProfileHeading = styled.h1``;

function Profile() {
    const { user, isPending: isPendingUser } = useFetchUser();
    const { mutate: updateProfile, isPending: isUpdatingProfile } = useUpdateProfile();
    const { mutate: updatePassword, isPending: isUpdatingPassword } = useUpdatePassword();

    const [image, setImage] = useState(null);
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [newPasswordConfirm, setNewPasswordConfirm] = useState("");

    if (isPendingUser || isUpdatingPassword || isUpdatingProfile) return <Spinner />;

    function onUpdateProfile(e) {
        e.preventDefault();

        const formData = new FormData();

        if (image) formData.append("avatar", image);
        if (name) formData.append("name", name);
        if (email) formData.append("email", email);

        updateProfile(formData);
        setEmail("");
        setName("");
        setImage(null);
    }

    function onUpdatePassword(e) {
        e.preventDefault();

        if (currentPassword && newPassword && newPasswordConfirm)
            updatePassword({ cur: currentPassword, pass: newPassword, confirm: newPasswordConfirm });

        setCurrentPassword("");
        setNewPassword("");
        setNewPasswordConfirm("");
    }

    return (
        <StyledProfile>
            <ProfileSection>
                <ProfileHeading style={{ marginBottom: "2rem" }}>Update comparePasswordsYour Profile</ProfileHeading>

                <FormImageName onSubmit={onUpdateProfile}>
                    <ProfileHeading as="h3">Update your avatar and email</ProfileHeading>
                    <FormImage>
                        <img src={`${APIStatic}/${user.avatar}`} alt="Users profile" />
                        <FormField>
                            <label>Choose an Image</label>
                            <input type="file" onChange={(e) => setImage(e.target.files[0])} name="image" />
                        </FormField>
                    </FormImage>

                    <FormField>
                        <label>Email</label>
                        <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
                    </FormField>

                    <FormField>
                        <label>Name</label>
                        <Input value={name} onChange={(e) => setName(e.target.value)} />
                    </FormField>

                    <Button>Confirm Update</Button>
                </FormImageName>

                <FormPassword onSubmit={onUpdatePassword}>
                    <ProfileHeading as="h3">Update your password</ProfileHeading>
                    <FormField>
                        <label>Your Current Password</label>
                        <Input
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            type="password"
                        />
                    </FormField>

                    <FormField>
                        <label>New Password</label>
                        <Input value={newPassword} onChange={(e) => setNewPassword(e.target.value)} type="password" />
                    </FormField>

                    <FormField>
                        <label>Confirm New Password</label>
                        <Input
                            value={newPasswordConfirm}
                            onChange={(e) => setNewPasswordConfirm(e.target.value)}
                            type="password"
                        />
                    </FormField>

                    <Button>Confirm Update</Button>
                </FormPassword>

                <AccountActions>
                    <Button variation="delete">Delete Account</Button>
                    <Button variation="secondary">Logout</Button>
                </AccountActions>
            </ProfileSection>
        </StyledProfile>
    );
}

export default Profile;
