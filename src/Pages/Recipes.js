import React, { Component } from "react";
import Search from "../components/Search";
import RecipeList from "../components/RecipeList";
import { recipeData } from "../data/tempList";

export default class Recipes extends Component {
  constructor(props) {
    super(props);
    this.getrecipe = this.getrecipe.bind(this);
  }

  state = {
    recipeData: recipeData,
    current: "",
    url: `https://www.food2fork.com/api/search?key=${process.env.REACT_APP_API_KEY}`,
    baseurl: `https://www.food2fork.com/api/search?key=${process.env.REACT_APP_API_KEY}`,
    query: "&q=",
    error: ""
  };

  async getrecipe() {
    try {
      const data = await fetch(this.state.url);
      const jsondata = await data.json();
      if (jsondata.recipes.length === 0) {
        this.setState(() => {
          return { error: "Sorry, but your search did not return any recipes, please search again" };
        });
      } else {
        this.setState(() => {
          return { recipeData: jsondata.recipes, error: "" };
        });
      }
    } catch (error) {
      console.log(error);
    }
  }
  componentDidMount() {
    this.getrecipe();
  }

  handleChange = e => {
    this.setState({
      current: e.target.value
    });
  };
  handleSubmit = e => {
    e.preventDefault();
    const requested = this.state.current;
    this.setState(
      () => {
        return {
          url: this.state.baseurl + this.state.query + requested,
          current: ""
        };
      },
      () => {
        this.getrecipe();
      }
    );
  };
  render() {
    return (
      <React.Fragment>
        <Search
          current={this.state.current}
          handleChange={this.handleChange}
          handleSubmit={this.handleSubmit}
        />
        {this.state.error ? (
          <div className="container">
            <div className="row">
              <div className="col-10 mx-auto text-center">
                <h1 className="text-danger text-uppercase my-5">{this.state.error}</h1>
              </div>
            </div>
          </div>
        ) : (
          <RecipeList recipeData={this.state.recipeData} />
        )}
      </React.Fragment>
    );
  }
}
