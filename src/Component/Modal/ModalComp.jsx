import React, { Children } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import './ModalComp.css'
const ModalComp = ({ show, onHide, onSave, title, children, type, actionLoading, Error, Success }) => {
    console.log(actionLoading)
    return (
        <Modal show={show} onHide={onHide} size="md" type={type} centered>
            <Modal.Header closeButton>
                <Modal.Title>{title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {Success ? <div className="alert alert-success text-center fs-3">
                    {Success}
                </div> : ''}
                
                {Error ? <div className="alert alert-danger text-center fs-3">
                    {Error}
                </div> : ''}
                {children}
            </Modal.Body>
            <Modal.Footer>
                <button onClick={onHide} type="button" id="cancelEditBtn" className="btn cancel-btn me-2" style={{ backgroundColor: "var(--grey-300)", color: 'white' }}>
                    Cancel
                </button>
                <button id="saveChanges" disabled={actionLoading} type="submit" className="btn save-btn" style={{ backgroundColor: "var(--orange)" }} onClick={onSave}>
                    {actionLoading ? (
                        <>
                            <span id="submitText" className="btn-text">Saving ...</span>
                        </>
                    ) : <span id="submitText" className="btn-text">Save changes</span>}
                </button>
            </Modal.Footer>
        </Modal>
    );
};

export default ModalComp;