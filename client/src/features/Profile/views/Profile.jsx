import { useState } from "react";
import { useAuth } from "../../../shared/context/AuthContext";
import Button from "../../../shared/components/Button";
import styled from "styled-components";

const StyledProfile = styled.div`
    display: flex;
    justify-content: center;
    margin: 3rem 0;
`;

const ProfileSection = styled.div`
    max-width: 65rem;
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

    & label,
    input {
        color: var(--color-border-subtle);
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

function Profile() {
    const { user } = useAuth();
    const [image, setImage] = useState();
    const [name, setName] = useState();
    const [currentPassword, setCurrentPassword] = useState();
    const [newPassword, setNewPassword] = useState();
    const [newPasswordConfirm, setNewPasswordConfirm] = useState();

    console.log(user);
    return (
        <StyledProfile>
            <Button variation="secondary">Go Back</Button>

            <ProfileSection>
                <FormImageName>
                    <FormImage>
                        {/* <img src={user.avatar} alt="Users profile" /> */}
                        <FormField>
                            <label>Choose an Image</label>
                            <input type="file" onChange={(e) => setImage(e.target.files[0])} name="image" />
                        </FormField>
                    </FormImage>

                    <FormField>
                        <label>Name</label>
                        <input value={name} setValue={setName} />
                    </FormField>

                    <Button>Confirm Update</Button>
                </FormImageName>

                <FormPassword>
                    <FormField>
                        <label>Your Current Password</label>
                        <input value={currentPassword} setValue={setCurrentPassword} type="password" />
                    </FormField>

                    <FormField>
                        <label>New Password</label>
                        <input value={newPassword} setValue={setNewPassword} type="password" />
                    </FormField>

                    <FormField>
                        <label>Confirm New Password</label>
                        <input value={newPasswordConfirm} setValue={setNewPasswordConfirm} type="password" />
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
