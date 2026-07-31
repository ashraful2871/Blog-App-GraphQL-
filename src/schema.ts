export const typeDefs = `#graphql

    type Query {
        me: User
        users: [User]
        posts: [Post]
        profile (userId:ID!): Profile

    }

    type Mutation {
    signup(
    name:String!,
    email:String!,
    bio:String,
    password:String!
    ):AuthPaylod,

    signin(
    email: String!,
    password: String!,
    ):AuthPaylod,

    addPost(post : PostInput!):PostPaylod!
    updatePost(id:ID!, post: PostInput!):PostPaylod
    deletePost(id:ID!):PostPaylod,
    publishedPost(id:ID!):PostPaylod
    }

    type AuthPaylod {
    userError: String
    token:String
    }

    type PostPaylod {
    userError: String
    post: Post
    }


   type Post {
            id: ID!
            title: String
            content: String
            author: User
            createdAt: String
            published: Boolean
            }

            type User {
            id: ID!
            name: String
            email: String
            createdAt: String   
            posts : [Post]
            }

            type Profile {
            id: ID!
            bio: String
            createdAt: String
            user: User
            }


            input PostInput{
                title:String
                content: String
            }
            `;
