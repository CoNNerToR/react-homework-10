import React from 'react';
import {FlexboxGrid, Loader} from "rsuite";
import { Card,Placeholder} from 'rsuite';
import PhotoModal from "./PhotoModal.jsx";
import PropTypes from "prop-types";



const PhotoGrid = ({photos,onPhotoClick,isLoading}) => {

    return (
        <>
        <FlexboxGrid justify="space-around">

            {isLoading &&  <Loader center size="lg" backdrop content="loading..." vertical />
            }

            {photos.map((photo) => (
                <FlexboxGrid.Item
                    key={photo.id}>
                    <Card width={320} shaded>
                        <img
                            src={photo.thumbnailUrl}
                            alt={photo.title}
                            onClick={() => onPhotoClick(photo)}
                        />
                        <Card.Header as="h5">{photo.title}</Card.Header>
                        <Card.Body>

                            <p>{photo.thumbnailUrl}</p>
                            <p>{photo.url}</p>
                        </Card.Body>
                    </Card>
                </FlexboxGrid.Item>
            ))}

        </FlexboxGrid>

        </>
    );

};

PhotoModal.propTypes = {
    photos: PropTypes.array.isRequired,
    onPhotoClick: PropTypes.func.isRequired,
    isLoading: PropTypes.bool.isRequired
}

export default PhotoGrid;