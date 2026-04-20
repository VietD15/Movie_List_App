import PropTypes from 'prop-types'
import React from 'react';


function Header ({onSearch}) {
    const [query, setQuery] = React.useState('');
    const handleInputChange = (e) => {
        setQuery(e.target.value);
    }


    return <div className="p-4 bg-black flex items-center justify-between">
        <div className="flex items-center space-x-4">
            <h1 className="text-red-700 text-3xl uppercase font-bold">Movie</h1>
            <nav className="flex items-center space-x-4">
                <a href="#" className="text-white">Home</a>
                <a href="#" className="text-white">About</a>
                <a href="#" className="text-white">Contact</a>
            </nav>
        </div>
        <div className="flex items-center space-x-4">
            <input type="text" placeholder="Search..." value={query} onChange={handleInputChange} className="p-3 text-black bg-white"/>
            <button  className="p-2 text-white bg-red-600" onClick={() => onSearch(query)}>Search</button>

        </div>
    </div>
}

Header.propTypes = {
    onSearch: PropTypes.func
}

export default Header;