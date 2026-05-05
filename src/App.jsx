import RegistrationForm from './Registration-form';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import UserTable from './User-Table';
import Image from 'react-bootstrap/Image';
import BasicExample from './Navbar';
import Form from 'react-bootstrap/Form';
import "./App.css";

function App() {
  return (
    <div className="App">
< BasicExample />


       <Container>
      <Row>
        <Col><RegistrationForm label='first name'type='text'/></Col>
        <Col><RegistrationForm label='last name' type='text' /></Col>
      </Row>
      <Row>
        <Col><RegistrationForm label='email' required type='text' /></Col>
      </Row>
      <Row>
        <Col><RegistrationForm label='password' required type='password' /></Col>
      </Row>
      <Row>
        <Col><Form.Label className="requiredField">Accept terms and conditions</Form.Label></Col>
        <Col><Form.Check required type="checkbox"/></Col>
      </Row>
      
      <Row>
          <Col><Button variant="success">Submit</Button></Col>
      </Row>
      </Container>
      <UserTable />
     

      <Container fluid>
        <Row>
          <Col>
          <Image src="https://img.magnific.com/free-photo/panta-de-sau-sunset_1398-4423.jpg" fluid />
        </Col>
        </Row>
      </Container>

<Container>
        <Row>
          <Col>
          <Image src="https://img.magnific.com/free-photo/high-angle-shot-key-summit-lake-marian-new-zealand_181624-43215.jpg" roundedCircle />
        </Col>
        </Row>
      </Container>

      <div className="d-grid gap-2">
          <Button variant="primary" size="lg">Enter</Button>{' '}
        <Button className="d-none d-md-block" variant="success" size="lg">Exit</Button>{' '}
        </div>

      </div>   

       
  );
}

export default App;
