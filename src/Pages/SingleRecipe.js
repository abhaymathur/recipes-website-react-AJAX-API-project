import React, { Component } from "react";
import { Link } from "react-router-dom";

export default class SingleRecipe extends Component {
  constructor(props) {
    super(props);
    const id = this.props.match.params.id;
    this.state = {
      recipeData: {},
      id: id,
      loading: true
    };
  }

  async componentDidMount() {
    const url = `https://www.food2fork.com/api/get?key=${process.env.REACT_APP_API_KEY}&rId=${this.state.id}`;
    try {
      const response = await fetch(url);
      const responseData = await response.json();
      this.setState({
        recipeData: responseData.recipe,
        loading: false
      });
    } catch (error) {}
  }
  render() {
    const {
      image_url,
      publisher,
      publisher_url,
      source_url,
      title,
      ingredients
    } = this.state.recipeData;
    if (this.state.loading) {
      return (
        <div className="container">
          <div className="row">
            <div className="col-10 mx-auto col-md-6 my-3">
              <h1 className="text-uppercase text-orange text-center">Loading...</h1>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className="container my-5">
        <div className="row">
          <div className="col mt-16">
            <Link to="/recipes" className="btn btn-warning text-capitalize">
              Back to recipes
            </Link>
          </div>
          <div className="col mt-16">
            <h4 className="text-uppercase">{title}</h4>
            <h4 className="text-slanted text-orange">
              provided by {publisher}
            </h4>
            <a className="btn btn-primary text-capitalize" href={publisher_url}>
              publisher webpage
            </a>
            <a className="btn btn-success text-capitalize" href={source_url}>
              Recipe URL
            </a>
          </div>
        </div>
        <div className="row">
          <div className="col mt-16">
            <img src={image_url} alt="food" />
          </div>
          <div className="col mt-16">
            <ul className="list-group list-unstyled">
              {ingredients.map(item => (
                <li className="list-group-item">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }
}

SingleRecipe.defaultProps = {
  recipeData: {}
};
