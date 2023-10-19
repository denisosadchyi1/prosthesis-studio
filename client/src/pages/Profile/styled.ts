import styled from "styled-components";
import colors from "static/colors";

export const ProfileContainer = styled.div`
  width: 1000px;
  margin: 100px auto;
`;

export const FieldWrapper = styled.div`
  width: 200px;
  border-bottom: 2px solid #000;
`;

export const AuthWrapper = styled.div`
  background: rgb(255, 255, 255);
  box-shadow: rgb(52 54 67 / 20%) 0px 8px 24px;
  border-radius: 30px;
  padding: 50px 50px 30px;
  width: 594px;
  /* position: absolute; */
  /* top: 50%; */
  /* left: 50%; */
  /* transform: translate(-50%, -50%); */
  z-index: 10;
`;

export const Form = styled.form`
  padding: 0px 20px;
  text-align: center;
`;

export const InputWrapper = styled.div`
  margin: 40px 0;
  input {
    margin: 15px 0;
  }
`;

export const ButtonWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 0 auto;
`;

export const Title = styled.div`
  font-weight: 900;
  font-size: 38px;
  line-height: 120%;
  text-align: center;
  color: ${colors.dark};

  @media screen and (max-width: 1201px) {
    font-size: 28px;
  }

  @media screen and (max-width: 767px) {
    font-size: 20px;
  }
`;

export const UserIconImg = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 100%;
  display: block;
  margin: 10px auto 0 auto;
`;

export const LoaderWrapper = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  margin-right: -50%;
  transform: translate(-50%, -50%);
`;
