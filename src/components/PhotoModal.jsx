import {Modal, Button, Placeholder, Loader} from "rsuite";
import PropTypes from "prop-types";

const PhotoModal = ({ show, onClose, photo, onNext, onPrev }) => {

    return (


        <Modal open={show} onClose={onClose} size="lg">

            <Modal.Header>
                <Modal.Title>{photo.title}</Modal.Title>
            </Modal.Header>
            <Modal.Body style={{ textAlign: "center" }}>
                        <img
                            src={photo.url}
                            alt={photo.title}
                            style={{ maxWidth: "100%" }}
                        />
            </Modal.Body>
            <Modal.Footer>
                <Button onClick={onPrev} appearance="default">
                    Prev
                </Button>
                <Button onClick={onNext} appearance="default">
                    Next
                </Button>
                <Button onClick={onClose} appearance="primary">
                    Close
                </Button>
            </Modal.Footer>
        </Modal>

    );
};

PhotoModal.propTypes = {
    photos: PropTypes.array.isRequired,
    onPhotoClick: PropTypes.func.isRequired,
    show: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onNext: PropTypes.func.isRequired,
    onPrev: PropTypes.func.isRequired,
}

export default PhotoModal;
