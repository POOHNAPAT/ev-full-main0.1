import React from 'react';
import {
  Navbar,
  Nav,
  Form,
  FormControl,
  Container,
  InputGroup
} from 'react-bootstrap';
import { FaSearch, FaUserCircle } from 'react-icons/fa';
import './CustomNavbar.css'; // ไฟล์ CSS สำหรับปรับแต่งสีและรูปร่าง

function CustomNavbar() {
  return (
    // "expand='lg'" = ให้เมนูยุบเป็นปุ่ม hamburger เมื่อหน้าจอเล็กกว่า "lg"
    // "className='custom-navbar'" = เพื่อใช้สไตล์สีฟ้าที่เรากำหนดเอง
    <Navbar expand="lg" className="custom-navbar" fixed="top">
      <Container fluid>
        {/* --- 1. ส่วนซ้าย: โลโก้ --- */}
        <Navbar.Brand href="#home" className="logo-brand">
          <strong>EV</strong> Charger
        </Navbar.Brand>
        
        {/* --- 2. ปุ่มเมนูสำหรับจอมือถือ --- */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* --- 3. ส่วนที่จะยุบรวมกัน --- */}
        <Navbar.Collapse id="basic-navbar-nav">
          
          {/* --- ลิงก์เมนูด้านซ้าย --- */}
          <Nav className="me-auto">
            <Nav.Link href="#home">หน้าแรก</Nav.Link>
            <Nav.Link href="#map">แผนที่</Nav.Link>
            <Nav.Link href="#reviews">รีวิว</Nav.Link>
          </Nav>

          {/* --- ส่วนกลาง: ค้นหา --- */}
          <Form className="d-flex mx-auto my-2 my-lg-0 search-form">
            <InputGroup className="search-input-group">
              <InputGroup.Text id="basic-addon1">
                <FaSearch />
              </InputGroup.Text>
              <FormControl
                placeholder="ค้นหาสถานีชาร์จจากตำแหน่งปัจจุบัน"
                aria-label="Search"
              />
            </InputGroup>
          </Form>

          {/* --- ส่วนขวา: ติดต่อเรา + ไอคอน --- */}
          <Nav className="align-items-center">
            <Nav.Link href="#contact">ติดต่อเรา</Nav.Link>
            <span className="flag-icon mx-2" role="img" aria-label="Thai Flag">
              🇹🇭
            </span>
            <Nav.Link href="#profile">
              <FaUserCircle size={28} />
            </Nav.Link>
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default CustomNavbar;
