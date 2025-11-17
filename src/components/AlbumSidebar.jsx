import {List, Loader, Placeholder} from "rsuite";
import ListItem from "rsuite/ListItem";
import PropTypes from "prop-types";

const AlbumSidebar = ({albums,onSelectAlbum, isLoading }) => {

    return (
        <>
            <List bordered hover>

                {isLoading &&  <div>
                    <Placeholder.Paragraph rows={8} />
                    <Loader backdrop content="loading..." vertical />
                </div>}

                {albums.map((album)  => (
                    <ListItem
                        key={album.id}
                        onClick={() => onSelectAlbum(album.id)}
                    >
                        {album.id} {album.title}
                    </ListItem>
                ))}
            </List>
        </>
    );
};

AlbumSidebar.propTypes = {
    albums: PropTypes.array.isRequired,
    onSelectAlbum: PropTypes.func.isRequired,
    isLoading: PropTypes.bool.isRequired,
}

export default AlbumSidebar;