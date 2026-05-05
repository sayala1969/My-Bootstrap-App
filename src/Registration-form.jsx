import Form from 'react-bootstrap/Form';


function RegistrationForm( props) {
    const { label,required, type } = props;
  return (
    <>
      <Form.Label htmlFor="inputPassword5" className={required ? "requiredField" : ""}>
        {label}
      </Form.Label>
      <Form.Control
        type={type}
        required={required}
        id="inputPassword5"
        aria-describedby="passwordHelpBlock"
      />
    </> 
  );
}

export default RegistrationForm;